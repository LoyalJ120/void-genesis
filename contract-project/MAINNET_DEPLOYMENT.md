# Ethereum Mainnet deployment — VØID / Nebula Core #001

This is the replacement publication path for the original token that OpenSea could not parse. The original contract and token remain untouched.

## Fixed publication details

- Network: Ethereum Mainnet (Chain ID 1)
- Standard: ERC-721
- Collection: VØID — GENESIS
- Symbol: VOID
- Token ID: 1
- Supply: 1
- Owner and recipient: `0x346deF0E597743790b71a9156C8A680FC76346aA`
- Metadata URI: `https://loyalj120.github.io/void-genesis/metadata-hosted.json`
- Image: `https://loyalj120.github.io/void-genesis/media/void-genesis-cover-optimized.jpg`
- Interactive artwork: `https://loyalj120.github.io/void-genesis/`

The metadata URL is HTTPS and is the GitHub Pages JSON already checked in a browser. Do not use the old IPFS metadata URI for this replacement mint.

## Contract

Use `contracts/VOIDGenesis001.sol` (Solidity 0.8.24, OpenZeppelin Contracts 5.0.2, optimizer enabled with 200 runs).

Constructor argument:
`0x346deF0E597743790b71a9156C8A680FC76346aA`

After deployment, call exactly once:

`mintGenesis("0x346deF0E597743790b71a9156C8A680FC76346aA", "https://loyalj120.github.io/void-genesis/metadata-hosted.json")`

## Remix + MetaMask procedure

1. Open https://remix.ethereum.org.
2. Create `VOIDGenesis001.sol` and paste the source from this repository. Resolve the two OpenZeppelin imports from version 5.0.2.
3. Compile with Solidity 0.8.24 and optimizer enabled (200 runs).
4. In Deploy & Run, choose Injected Provider - MetaMask. Confirm MetaMask is on Ethereum Mainnet and the connected account is exactly the owner/recipient address above.
5. Select `VOIDGenesis001`, enter the constructor address above, and deploy. Review the network, account, and gas estimate in MetaMask before signing. This is transaction 1.
6. Once deployment is confirmed, expand the deployed contract and call `mintGenesis` with the exact recipient and HTTPS metadata URI above. Review and sign transaction 2.
7. Verify on Etherscan: `minted() == true`, `ownerOf(1)` equals the recipient, and `tokenURI(1)` equals the HTTPS metadata URI.
8. Open the new contract/token page on OpenSea and request Refresh metadata if necessary.

## Important safeguards

- Deployment and minting are two separate Mainnet transactions and both cost ETH gas.
- Gas varies with network congestion; use the live estimate MetaMask displays. Do not proceed if the total cost shown is not acceptable.
- The deployer wallet must have enough ETH for both transactions.
- Never paste a seed phrase or private key into ChatGPT, GitHub, a website, or Remix.
- No transaction has been signed or submitted by this project documentation.
- The original token at contract `0xC5B56d3F3E57193ae4A048B6DFAf0E2b3aCa3f` remains separate and unchanged.
