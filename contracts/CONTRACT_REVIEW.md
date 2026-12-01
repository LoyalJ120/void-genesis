# Smart contract review notes — VOIDGenesis001

- Standard: ERC-721; OpenZeppelin Contracts 5.0.2; Solidity 0.8.24.
- Collection: `VØID — GENESIS`; symbol `VOID`; one token, ID 1.
- Mint is owner-only and permanently limited to one token. No public metadata update function exists.
- This is an unaudited draft. Compilation and tests must pass before deployment.
- The contract has no royalty enforcement. Marketplace creator-fee behavior is not guaranteed by ERC-721 itself.
- Owner can transfer ownership using OpenZeppelin Ownable; that does not increase supply.
- Confirm exact wallet, constructor argument, final metadata URI, gas estimate and source verification before any deployment.
- Store no private keys or seed phrases in GitHub. Mainnet deployment requires separate explicit approval.