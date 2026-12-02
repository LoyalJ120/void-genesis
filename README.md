# VØID — GENESIS / Nebula Core #001

Independent digital art project for interactive 3D artwork and ERC-721 publishing.

## Live links

- **Control Center:** https://loyalj120.github.io/void-genesis/control-center.html
- **Interactive artwork:** https://loyalj120.github.io/void-genesis/
- **Hosted metadata:** https://loyalj120.github.io/void-genesis/metadata-hosted.json
- **OpenSea token:** https://opensea.io/assets/ethereum/0x0ead1Db4542dfcc577ef64923c17ED9055db4478/1
- **Etherscan contract:** https://etherscan.io/address/0x0ead1Db4542dfcc577ef64923c17ED9055db4478

## Current contract

- Network: Ethereum Mainnet
- Standard: ERC-721
- Collection: VØID — GENESIS
- Token ID: 1
- Contract: `0x0ead1Db4542dfcc577ef64923c17ED9055db4478`
- Owner / recipient: `0x346deF0E597743790b71a9156C8A680FC76346aA`
- Metadata URI: `https://loyalj120.github.io/void-genesis/metadata-hosted.json`

The earlier contract at `0xC5B56d3F3E57193ae4A048B6DFAf0E2b3aCa3f` remains separate and unchanged.

## Control Center

The Control Center is a client-side dashboard. Connect MetaMask on Ethereum Mainnet to inspect the contract, ownership, mint status, token URI, and hosted metadata. It does not hold keys or sign transactions for you.

Wallet transactions must be reviewed and signed by the wallet owner in MetaMask. Never enter a seed phrase or private key into this site, ChatGPT, GitHub, or Remix.

## Repository contents

- `index.html` — interactive Chromatic V3 artwork.
- `control-center.html` — wallet-connected contract and metadata monitor.
- `metadata-hosted.json` — HTTPS NFT metadata.
- `contracts/` — Solidity source and deployment notes.
- `contract-project/` — Hardhat project, tests, and deployment guide.
- `PUBLISH_CHECKLIST.md` — publication checklist.

## Security

Do not commit private keys, seed phrases, wallet secrets, or API secrets. Any future deployment or mint is a separate on-chain transaction and requires explicit wallet approval.
