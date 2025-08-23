import json
import os
import requests
from typing import Dict, List, Optional, Any
import logging

class AOSIntegration:
    """
    Integration with Andromeda Operating System (aOS) for carbon credit tokenization
    """
    
    def __init__(self, config_path: str = "../blockchain/config"):
        self.config_path = config_path
        self.base_url = os.getenv("AOS_RPC_URL", "http://localhost:26657")
        self.chain_id = os.getenv("AOS_CHAIN_ID", "andromeda-1")
        self.wallet_address = os.getenv("AOS_WALLET_ADDRESS")
        self.private_key = os.getenv("AOS_PRIVATE_KEY")
        
        self.logger = logging.getLogger(__name__)
        
        # Load configurations
        self.token_config = self._load_config("token_creator.json")
        self.splitter_config = self._load_config("conditional_splitter.json")
        self.staking_config = self._load_config("staking_config.json")
        self.dao_config = self._load_config("dao_config.json")
    
    def _load_config(self, filename: str) -> Dict:
        """Load configuration from JSON file"""
        try:
            config_file = os.path.join(self.config_path, filename)
            with open(config_file, 'r') as f:
                return json.load(f)
        except FileNotFoundError:
            self.logger.warning(f"Config file {filename} not found")
            return {}
    
    def create_carbon_token(self, project_id: str, carbon_amount: float, 
                          validation_score: float, metadata: Dict) -> Dict:
        """
        Create a carbon credit token using aOS Token Creator
        
        Args:
            project_id: Unique project identifier
            carbon_amount: Amount of carbon sequestered (in kg)
            validation_score: AI validation score (0-1)
            metadata: Additional project metadata
            
        Returns:
            Dict containing token creation result
        """
        try:
            # Calculate token amount based on carbon and validation score
            token_amount = int(carbon_amount * validation_score * 1000000)  # 6 decimals
            
            token_data = {
                "name": f"Carbon Credit - {project_id}",
                "symbol": "TTCC",
                "decimals": 6,
                "initial_supply": str(token_amount),
                "description": f"AI-verified carbon credit for project {project_id}",
                "metadata": {
                    "project_id": project_id,
                    "carbon_amount": carbon_amount,
                    "validation_score": validation_score,
                    "environmental_impact": metadata.get("environmental_impact", "carbon_sequestration"),
                    "verification_method": "ai_verified",
                    "timestamp": metadata.get("timestamp"),
                    "location": metadata.get("location"),
                    "project_type": metadata.get("project_type", "reforestation")
                }
            }
            
            # Simulate aOS token creation
            result = {
                "success": True,
                "token_address": f"aos_token_{project_id}",
                "token_amount": token_amount,
                "project_id": project_id,
                "carbon_amount": carbon_amount,
                "validation_score": validation_score,
                "metadata": token_data["metadata"]
            }
            
            self.logger.info(f"Created carbon token for project {project_id}")
            return result
            
        except Exception as e:
            self.logger.error(f"Error creating carbon token: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def distribute_rewards(self, project_id: str, total_amount: int, 
                         validation_score: float) -> Dict:
        """
        Distribute carbon credit rewards using aOS Conditional Splitter
        
        Args:
            project_id: Project identifier
            total_amount: Total reward amount
            validation_score: AI validation score
            
        Returns:
            Dict containing distribution result
        """
        try:
            # Determine split based on validation score
            if validation_score >= 0.9:
                split_percentage = 80
                condition = "high_impact"
            elif validation_score >= 0.7:
                split_percentage = 60
                condition = "medium_impact"
            else:
                split_percentage = 40
                condition = "low_impact"
            
            # Calculate distributions
            creator_amount = int(total_amount * 0.7)
            validator_amount = int(total_amount * 0.15)
            dao_amount = int(total_amount * 0.10)
            environmental_amount = int(total_amount * 0.05)
            
            distribution = {
                "project_id": project_id,
                "total_amount": total_amount,
                "validation_score": validation_score,
                "condition": condition,
                "split_percentage": split_percentage,
                "distributions": {
                    "project_creator": creator_amount,
                    "validator_pool": validator_amount,
                    "dao_treasury": dao_amount,
                    "environmental_fund": environmental_amount
                }
            }
            
            self.logger.info(f"Distributed rewards for project {project_id}")
            return {"success": True, "distribution": distribution}
            
        except Exception as e:
            self.logger.error(f"Error distributing rewards: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def stake_tokens(self, user_address: str, amount: int, lock_period: int = 2592000) -> Dict:
        """
        Stake carbon credit tokens using aOS CW20 Staking
        
        Args:
            user_address: User's wallet address
            amount: Amount to stake
            lock_period: Lock period in seconds
            
        Returns:
            Dict containing staking result
        """
        try:
            # Calculate reward rate based on stake amount
            if amount >= 100000000:
                reward_rate = 0.12
                tier = "gold"
            elif amount >= 10000000:
                reward_rate = 0.08
                tier = "silver"
            else:
                reward_rate = 0.05
                tier = "bronze"
            
            staking_data = {
                "user_address": user_address,
                "amount": amount,
                "lock_period": lock_period,
                "reward_rate": reward_rate,
                "tier": tier,
                "start_time": "current_timestamp",
                "end_time": "current_timestamp + lock_period"
            }
            
            self.logger.info(f"Staked {amount} tokens for user {user_address}")
            return {"success": True, "staking": staking_data}
            
        except Exception as e:
            self.logger.error(f"Error staking tokens: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def create_dao_proposal(self, proposer: str, title: str, description: str, 
                           proposal_type: str, actions: List[Dict]) -> Dict:
        """
        Create a DAO proposal using aOS DAO & Voting
        
        Args:
            proposer: Proposer's wallet address
            title: Proposal title
            description: Proposal description
            proposal_type: Type of proposal
            actions: List of actions to execute
            
        Returns:
            Dict containing proposal creation result
        """
        try:
            proposal_data = {
                "proposer": proposer,
                "title": title,
                "description": description,
                "proposal_type": proposal_type,
                "actions": actions,
                "voting_period": 604800,  # 7 days
                "execution_delay": 259200,  # 3 days
                "quorum": "1000000000",
                "status": "active"
            }
            
            self.logger.info(f"Created DAO proposal: {title}")
            return {"success": True, "proposal": proposal_data}
            
        except Exception as e:
            self.logger.error(f"Error creating DAO proposal: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def vote_on_proposal(self, voter: str, proposal_id: str, vote: str, 
                        voting_power: int) -> Dict:
        """
        Vote on a DAO proposal
        
        Args:
            voter: Voter's wallet address
            proposal_id: Proposal identifier
            vote: Vote choice (yes/no/abstain)
            voting_power: Voter's voting power
            
        Returns:
            Dict containing voting result
        """
        try:
            vote_data = {
                "voter": voter,
                "proposal_id": proposal_id,
                "vote": vote,
                "voting_power": voting_power,
                "timestamp": "current_timestamp"
            }
            
            self.logger.info(f"Vote cast on proposal {proposal_id}: {vote}")
            return {"success": True, "vote": vote_data}
            
        except Exception as e:
            self.logger.error(f"Error voting on proposal: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def get_marketplace_listings(self) -> List[Dict]:
        """
        Get carbon credit marketplace listings
        
        Returns:
            List of marketplace listings
        """
        try:
            # Simulate marketplace data
            listings = [
                {
                    "id": "listing_1",
                    "project_id": "project_001",
                    "seller": "0x1234...",
                    "amount": 1000000,
                    "price_per_token": 0.05,
                    "total_price": 50000,
                    "carbon_amount": 1000,
                    "validation_score": 0.95,
                    "environmental_impact": "high"
                },
                {
                    "id": "listing_2",
                    "project_id": "project_002",
                    "seller": "0x5678...",
                    "amount": 500000,
                    "price_per_token": 0.03,
                    "total_price": 15000,
                    "carbon_amount": 500,
                    "validation_score": 0.87,
                    "environmental_impact": "medium"
                }
            ]
            
            return {"success": True, "listings": listings}
            
        except Exception as e:
            self.logger.error(f"Error getting marketplace listings: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def create_lending_pool(self, collateral_token: str, collateral_amount: int,
                           borrow_amount: int, interest_rate: float) -> Dict:
        """
        Create a DeFi lending pool for carbon credits
        
        Args:
            collateral_token: Token used as collateral
            collateral_amount: Amount of collateral
            borrow_amount: Amount to borrow
            interest_rate: Interest rate for the loan
            
        Returns:
            Dict containing lending pool creation result
        """
        try:
            lending_pool = {
                "collateral_token": collateral_token,
                "collateral_amount": collateral_amount,
                "borrow_amount": borrow_amount,
                "interest_rate": interest_rate,
                "liquidation_threshold": 0.8,
                "health_factor": 1.5,
                "status": "active"
            }
            
            self.logger.info(f"Created lending pool with {collateral_amount} collateral")
            return {"success": True, "lending_pool": lending_pool}
            
        except Exception as e:
            self.logger.error(f"Error creating lending pool: {str(e)}")
            return {"success": False, "error": str(e)}
    
    def get_platform_statistics(self) -> Dict:
        """
        Get comprehensive platform statistics
        
        Returns:
            Dict containing platform statistics
        """
        try:
            stats = {
                "total_carbon_credits": 15420000,
                "total_carbon_offset_kg": 1234567,
                "active_projects": 45,
                "total_staked": 5000000,
                "total_liquidity": 2500000,
                "dao_proposals": 12,
                "active_voters": 156,
                "average_validation_score": 0.87,
                "environmental_impact": {
                    "trees_planted": 12500,
                    "carbon_sequestered_kg": 1234567,
                    "biodiversity_score": 0.92
                }
            }
            
            return {"success": True, "statistics": stats}
            
        except Exception as e:
            self.logger.error(f"Error getting platform statistics: {str(e)}")
            return {"success": False, "error": str(e)} 