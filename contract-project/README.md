# VØID — GENESIS / Nebula Core #001

Hardhat project for the draft one-of-one ERC-721 contract.

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run compile
npm test
```

Contract: `VØID — GENESIS` (`VOID`), Solidity 0.8.24, OpenZeppelin 5.0.2, token ID 1, max supply 1. Tests cover name/symbol, authorized mint, token URI, second-mint rejection, owner-only access and invalid arguments.

This draft is not audited. Validate locally, deploy to Sepolia, and verify metadata before considering Mainnet. Never commit wallet secrets.