# VØID — GENESIS / Nebula Core #001

Independent project for the first interactive 1/1 artwork and its ERC-721 publication workflow.

## Contents

- `media/nebula-core-001.html` — interactive Chromatic V3 artwork.
- `metadata.json` — NFT metadata template. Replace placeholder IPFS CIDs before minting.
- `contracts/` — ERC-721 contract draft, wallet configuration, and review notes.
- `contract-project/` — Hardhat project and automated tests.
- `.github/workflows/solidity-ci.yml` — compile and test workflow.
- `PUBLISH_CHECKLIST.md` — publication checklist.
- `STATUS.md` — current readiness status.

## Safety and deployment status

This repository is a preparation and testing workspace. The contract has **not** been compiled or deployed, the NFT has **not** been minted, and the artwork/metadata have **not** been uploaded to IPFS.

Do not commit private keys, seed phrases, or wallet secrets. Use Sepolia for testing before considering Ethereum Mainnet. Mainnet deployment and minting require a separate explicit approval and wallet signature.

## CI

GitHub Actions runs the Hardhat compile and test commands from `contract-project/` on pushes and pull requests.
