#!/bin/bash

echo "🚀 Deploying TerraTrust Carbon Credit Contract to Andromeda OS..."

# Set Andromeda configuration
ANDROMEDA_RPC="https://rpc.andromeda.zone"
ANDROMEDA_CHAIN_ID="andromeda-1"
WALLET_NAME="terratrust_wallet"

# Check if Andromeda CLI is installed
if ! command -v andromedad &> /dev/null; then
    echo "❌ Andromeda CLI not found. Installing..."
    # This would be the actual installation command
    echo "Please install Andromeda CLI manually"
    exit 1
fi

# Initialize wallet if not exists
if ! andromedad keys show $WALLET_NAME &> /dev/null; then
    echo "🔑 Creating wallet: $WALLET_NAME"
    andromedad keys add $WALLET_NAME --keyring-backend test
fi

# Get wallet address
WALLET_ADDRESS=$(andromedad keys show $WALLET_NAME -a --keyring-backend test)
echo "💰 Wallet Address: $WALLET_ADDRESS"

# Check balance
BALANCE=$(andromedad query bank balances $WALLET_ADDRESS --chain-id $ANDROMEDA_CHAIN_ID -o json | jq -r '.balances[0].amount // "0"')
echo "💎 Balance: $BALANCE ANDR"

# Compile CosmWasm contract
echo "🔨 Compiling Carbon Credit contract..."
cargo wasm

# Optimize the contract
echo "⚡ Optimizing contract..."
docker run --rm -v "$(pwd)":/code \
    --mount type=volume,source="$(basename "$(pwd)")_cache",target=/code/target \
    --mount type=volume,source=registry_cache,target=/usr/local/cargo/registry \
    cosmwasm/rust-optimizer:0.12.0

# Store the contract
echo "📦 Storing contract on Andromeda..."
STORE_TX=$(andromedad tx wasm store artifacts/carbon_credit_contract.wasm \
    --from $WALLET_NAME \
    --chain-id $ANDROMEDA_CHAIN_ID \
    --gas auto \
    --gas-adjustment 1.3 \
    --keyring-backend test \
    -y -o json)

CODE_ID=$(echo $STORE_TX | jq -r '.logs[0].events[] | select(.type=="store_code") | .attributes[] | select(.key=="code_id") | .value')
echo "📋 Contract Code ID: $CODE_ID"

# Instantiate the contract
echo "🚀 Instantiating Carbon Credit contract..."
INSTANTIATE_TX=$(andromedad tx wasm instantiate $CODE_ID '{}' \
    --from $WALLET_NAME \
    --chain-id $ANDROMEDA_CHAIN_ID \
    --label "TerraTrust Carbon Credit Contract" \
    --gas auto \
    --gas-adjustment 1.3 \
    --keyring-backend test \
    -y -o json)

CONTRACT_ADDRESS=$(echo $INSTANTIATE_TX | jq -r '.logs[0].events[] | select(.type=="instantiate") | .attributes[] | select(.key=="_contract_address") | .value')
echo "📄 Contract Address: $CONTRACT_ADDRESS"

# Save contract details
echo "💾 Saving contract details..."
cat > contract_info.json << EOF
{
    "chain_id": "$ANDROMEDA_CHAIN_ID",
    "code_id": "$CODE_ID",
    "contract_address": "$CONTRACT_ADDRESS",
    "wallet_address": "$WALLET_ADDRESS",
    "deployment_time": "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
}
EOF

echo "✅ Deployment complete!"
echo "📋 Contract Details:"
echo "   Chain ID: $ANDROMEDA_CHAIN_ID"
echo "   Code ID: $CODE_ID"
echo "   Contract Address: $CONTRACT_ADDRESS"
echo "   Wallet Address: $WALLET_ADDRESS"

# Test the contract
echo "🧪 Testing contract functionality..."
echo "Creating test project..."
andromedad tx wasm execute $CONTRACT_ADDRESS '{"create_project":{"project_id":"test_project_001","carbon_amount":"1000","metadata":"Test carbon project"}}' \
    --from $WALLET_NAME \
    --chain-id $ANDROMEDA_CHAIN_ID \
    --gas auto \
    --gas-adjustment 1.3 \
    --keyring-backend test \
    -y

echo "✅ Contract deployment and testing complete!" 