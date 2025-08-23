use cosmwasm_std::{
    entry_point, to_binary, Binary, Deps, DepsMut, Env, MessageInfo,
    Response, StdResult, Uint128, Addr, Storage, CosmosMsg, WasmMsg,
    QueryRequest, WasmQuery, ContractResult, SystemResult,
};
use cw2::set_contract_version;
use cw_storage_plus::{Item, Map};
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

const CONTRACT_NAME: &str = "crates.io:carbon-credit-contract";
const CONTRACT_VERSION: &str = env!("CARGO_PKG_VERSION");

// State
#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct State {
    pub owner: Addr,
    pub total_carbon_credits: Uint128,
    pub total_projects: Uint128,
    pub staking_contract: Option<Addr>,
    pub dao_contract: Option<Addr>,
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct CarbonProject {
    pub project_id: String,
    pub carbon_amount: Uint128,
    pub metadata: String,
    pub creator: Addr,
    pub verified: bool,
    pub validation_score: u8,
    pub timestamp: u64,
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct CarbonCredit {
    pub token_id: String,
    pub project_id: String,
    pub carbon_amount: Uint128,
    pub owner: Addr,
    pub created_at: u64,
    pub verified: bool,
}

// Messages
#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum ExecuteMsg {
    CreateProject {
        project_id: String,
        carbon_amount: Uint128,
        metadata: String,
    },
    VerifyProject {
        project_id: String,
        validation_score: u8,
    },
    MintCarbonCredit {
        project_id: String,
        amount: Uint128,
    },
    TransferCredit {
        to: Addr,
        token_id: String,
        amount: Uint128,
    },
    StakeCredits {
        amount: Uint128,
        staking_period: u64,
    },
    VoteOnProposal {
        proposal_id: String,
        vote: String,
    },
    UpdateStakingContract {
        contract: Addr,
    },
    UpdateDaoContract {
        contract: Addr,
    },
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum QueryMsg {
    GetProject { project_id: String },
    GetCarbonCredit { token_id: String },
    GetBalance { address: Addr },
    GetPlatformStats {},
    GetStakingInfo { address: Addr },
    GetDaoProposals {},
}

// Responses
#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct ProjectResponse {
    pub project: CarbonProject,
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct CarbonCreditResponse {
    pub credit: CarbonCredit,
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct BalanceResponse {
    pub balance: Uint128,
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq, JsonSchema)]
pub struct PlatformStatsResponse {
    pub total_carbon_credits: Uint128,
    pub total_projects: Uint128,
    pub active_stakers: Uint128,
    pub total_staked: Uint128,
    pub dao_proposals: Uint128,
}

// Storage
pub const STATE: Item<State> = Item::new("state");
pub const PROJECTS: Map<&str, CarbonProject> = Map::new("projects");
pub const CARBON_CREDITS: Map<&str, CarbonCredit> = Map::new("carbon_credits");
pub const BALANCES: Map<&Addr, Uint128> = Map::new("balances");
pub const STAKING_INFO: Map<&Addr, Uint128> = Map::new("staking_info");

#[entry_point]
pub fn instantiate(
    deps: DepsMut,
    _env: Env,
    info: MessageInfo,
    _msg: (),
) -> Result<Response, cosmwasm_std::StdError> {
    let state = State {
        owner: info.sender.clone(),
        total_carbon_credits: Uint128::zero(),
        total_projects: Uint128::zero(),
        staking_contract: None,
        dao_contract: None,
    };
    set_contract_version(deps.storage, CONTRACT_NAME, CONTRACT_VERSION)?;
    STATE.save(deps.storage, &state)?;
    Ok(Response::new().add_attribute("method", "instantiate"))
}

#[entry_point]
pub fn execute(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    msg: ExecuteMsg,
) -> Result<Response, cosmwasm_std::ContractError> {
    match msg {
        ExecuteMsg::CreateProject { project_id, carbon_amount, metadata } => {
            execute_create_project(deps, env, info, project_id, carbon_amount, metadata)
        }
        ExecuteMsg::VerifyProject { project_id, validation_score } => {
            execute_verify_project(deps, env, info, project_id, validation_score)
        }
        ExecuteMsg::MintCarbonCredit { project_id, amount } => {
            execute_mint_carbon_credit(deps, env, info, project_id, amount)
        }
        ExecuteMsg::TransferCredit { to, token_id, amount } => {
            execute_transfer_credit(deps, env, info, to, token_id, amount)
        }
        ExecuteMsg::StakeCredits { amount, staking_period } => {
            execute_stake_credits(deps, env, info, amount, staking_period)
        }
        ExecuteMsg::VoteOnProposal { proposal_id, vote } => {
            execute_vote_on_proposal(deps, env, info, proposal_id, vote)
        }
        ExecuteMsg::UpdateStakingContract { contract } => {
            execute_update_staking_contract(deps, env, info, contract)
        }
        ExecuteMsg::UpdateDaoContract { contract } => {
            execute_update_dao_contract(deps, env, info, contract)
        }
    }
}

#[entry_point]
pub fn query(deps: Deps, _env: Env, msg: QueryMsg) -> StdResult<Binary> {
    match msg {
        QueryMsg::GetProject { project_id } => to_binary(&query_project(deps, project_id)?),
        QueryMsg::GetCarbonCredit { token_id } => to_binary(&query_carbon_credit(deps, token_id)?),
        QueryMsg::GetBalance { address } => to_binary(&query_balance(deps, address)?),
        QueryMsg::GetPlatformStats {} => to_binary(&query_platform_stats(deps)?),
        QueryMsg::GetStakingInfo { address } => to_binary(&query_staking_info(deps, address)?),
        QueryMsg::GetDaoProposals {} => to_binary(&query_dao_proposals(deps)?),
    }
}

// Execute functions
pub fn execute_create_project(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    project_id: String,
    carbon_amount: Uint128,
    metadata: String,
) -> Result<Response, cosmwasm_std::ContractError> {
    // Check if project already exists
    if PROJECTS.has(deps.storage, &project_id) {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Project already exists"),
        ));
    }

    let project = CarbonProject {
        project_id: project_id.clone(),
        carbon_amount,
        metadata,
        creator: info.sender.clone(),
        verified: false,
        validation_score: 0,
        timestamp: env.block.time.seconds(),
    };

    PROJECTS.save(deps.storage, &project_id, &project)?;
    
    let mut state = STATE.load(deps.storage)?;
    state.total_projects += Uint128::one();
    STATE.save(deps.storage, &state)?;

    Ok(Response::new()
        .add_attribute("method", "create_project")
        .add_attribute("project_id", project_id)
        .add_attribute("creator", info.sender))
}

pub fn execute_verify_project(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    project_id: String,
    validation_score: u8,
) -> Result<Response, cosmwasm_std::ContractError> {
    let state = STATE.load(deps.storage)?;
    
    // Only owner can verify projects
    if info.sender != state.owner {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Only owner can verify projects"),
        ));
    }

    let mut project = PROJECTS.load(deps.storage, &project_id)?;
    project.verified = true;
    project.validation_score = validation_score;
    
    PROJECTS.save(deps.storage, &project_id, &project)?;

    Ok(Response::new()
        .add_attribute("method", "verify_project")
        .add_attribute("project_id", project_id)
        .add_attribute("validation_score", validation_score.to_string()))
}

pub fn execute_mint_carbon_credit(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    project_id: String,
    amount: Uint128,
) -> Result<Response, cosmwasm_std::ContractError> {
    let project = PROJECTS.load(deps.storage, &project_id)?;
    
    if !project.verified {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Project not verified"),
        ));
    }

    let token_id = format!("{}_{}", project_id, env.block.time.seconds());
    let credit = CarbonCredit {
        token_id: token_id.clone(),
        project_id,
        carbon_amount: amount,
        owner: info.sender.clone(),
        created_at: env.block.time.seconds(),
        verified: true,
    };

    CARBON_CREDITS.save(deps.storage, &token_id, &credit)?;
    
    // Update balance
    let current_balance = BALANCES.load(deps.storage, &info.sender).unwrap_or_default();
    BALANCES.save(deps.storage, &info.sender, &(current_balance + amount))?;
    
    let mut state = STATE.load(deps.storage)?;
    state.total_carbon_credits += amount;
    STATE.save(deps.storage, &state)?;

    Ok(Response::new()
        .add_attribute("method", "mint_carbon_credit")
        .add_attribute("token_id", token_id)
        .add_attribute("amount", amount.to_string()))
}

pub fn execute_transfer_credit(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    to: Addr,
    token_id: String,
    amount: Uint128,
) -> Result<Response, cosmwasm_std::ContractError> {
    let credit = CARBON_CREDITS.load(deps.storage, &token_id)?;
    
    if credit.owner != info.sender {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Not the owner of this credit"),
        ));
    }

    if credit.carbon_amount < amount {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Insufficient balance"),
        ));
    }

    // Update sender balance
    let sender_balance = BALANCES.load(deps.storage, &info.sender).unwrap_or_default();
    BALANCES.save(deps.storage, &info.sender, &(sender_balance - amount))?;
    
    // Update recipient balance
    let recipient_balance = BALANCES.load(deps.storage, &to).unwrap_or_default();
    BALANCES.save(deps.storage, &to, &(recipient_balance + amount))?;

    Ok(Response::new()
        .add_attribute("method", "transfer_credit")
        .add_attribute("from", info.sender)
        .add_attribute("to", to)
        .add_attribute("amount", amount.to_string()))
}

pub fn execute_stake_credits(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    amount: Uint128,
    staking_period: u64,
) -> Result<Response, cosmwasm_std::ContractError> {
    let current_balance = BALANCES.load(deps.storage, &info.sender).unwrap_or_default();
    
    if current_balance < amount {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Insufficient balance"),
        ));
    }

    // Update balance
    BALANCES.save(deps.storage, &info.sender, &(current_balance - amount))?;
    
    // Update staking info
    let current_staked = STAKING_INFO.load(deps.storage, &info.sender).unwrap_or_default();
    STAKING_INFO.save(deps.storage, &info.sender, &(current_staked + amount))?;

    Ok(Response::new()
        .add_attribute("method", "stake_credits")
        .add_attribute("amount", amount.to_string())
        .add_attribute("staking_period", staking_period.to_string()))
}

pub fn execute_vote_on_proposal(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    proposal_id: String,
    vote: String,
) -> Result<Response, cosmwasm_std::ContractError> {
    // This would integrate with a DAO contract
    // For now, just log the vote
    Ok(Response::new()
        .add_attribute("method", "vote_on_proposal")
        .add_attribute("proposal_id", proposal_id)
        .add_attribute("vote", vote)
        .add_attribute("voter", info.sender))
}

pub fn execute_update_staking_contract(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    contract: Addr,
) -> Result<Response, cosmwasm_std::ContractError> {
    let mut state = STATE.load(deps.storage)?;
    
    if info.sender != state.owner {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Only owner can update contracts"),
        ));
    }

    state.staking_contract = Some(contract.clone());
    STATE.save(deps.storage, &state)?;

    Ok(Response::new()
        .add_attribute("method", "update_staking_contract")
        .add_attribute("contract", contract))
}

pub fn execute_update_dao_contract(
    deps: DepsMut,
    env: Env,
    info: MessageInfo,
    contract: Addr,
) -> Result<Response, cosmwasm_std::ContractError> {
    let mut state = STATE.load(deps.storage)?;
    
    if info.sender != state.owner {
        return Err(cosmwasm_std::ContractError::Std(
            cosmwasm_std::StdError::generic_err("Only owner can update contracts"),
        ));
    }

    state.dao_contract = Some(contract.clone());
    STATE.save(deps.storage, &state)?;

    Ok(Response::new()
        .add_attribute("method", "update_dao_contract")
        .add_attribute("contract", contract))
}

// Query functions
pub fn query_project(deps: Deps, project_id: String) -> StdResult<ProjectResponse> {
    let project = PROJECTS.load(deps.storage, &project_id)?;
    Ok(ProjectResponse { project })
}

pub fn query_carbon_credit(deps: Deps, token_id: String) -> StdResult<CarbonCreditResponse> {
    let credit = CARBON_CREDITS.load(deps.storage, &token_id)?;
    Ok(CarbonCreditResponse { credit })
}

pub fn query_balance(deps: Deps, address: Addr) -> StdResult<BalanceResponse> {
    let balance = BALANCES.load(deps.storage, &address).unwrap_or_default();
    Ok(BalanceResponse { balance })
}

pub fn query_platform_stats(deps: Deps) -> StdResult<PlatformStatsResponse> {
    let state = STATE.load(deps.storage)?;
    Ok(PlatformStatsResponse {
        total_carbon_credits: state.total_carbon_credits,
        total_projects: state.total_projects,
        active_stakers: Uint128::zero(), // Would calculate from staking info
        total_staked: Uint128::zero(),   // Would calculate from staking info
        dao_proposals: Uint128::zero(),  // Would query DAO contract
    })
}

pub fn query_staking_info(deps: Deps, address: Addr) -> StdResult<BalanceResponse> {
    let staked = STAKING_INFO.load(deps.storage, &address).unwrap_or_default();
    Ok(BalanceResponse { balance: staked })
}

pub fn query_dao_proposals(deps: Deps) -> StdResult<Binary> {
    // This would query the DAO contract
    to_binary(&"[]")
}

#[cfg(test)]
mod tests {
    use super::*;
    use cosmwasm_std::testing::{mock_dependencies, mock_env, mock_info};
    use cosmwasm_std::{coins, from_binary};

    #[test]
    fn test_instantiate() {
        let mut deps = mock_dependencies();
        let env = mock_env();
        let info = mock_info("creator", &coins(1000, "earth"));

        let res = instantiate(deps.as_mut(), env, info, ()).unwrap();
        assert_eq!(0, res.messages.len());
    }

    #[test]
    fn test_create_project() {
        let mut deps = mock_dependencies();
        let env = mock_env();
        let info = mock_info("creator", &coins(1000, "earth"));

        // Instantiate
        instantiate(deps.as_mut(), env.clone(), info.clone(), ()).unwrap();

        // Create project
        let msg = ExecuteMsg::CreateProject {
            project_id: "test_project".to_string(),
            carbon_amount: Uint128::new(1000),
            metadata: "Test project metadata".to_string(),
        };

        let res = execute(deps.as_mut(), env, info, msg).unwrap();
        assert_eq!(0, res.messages.len());
    }
} 