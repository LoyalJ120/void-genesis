# Sepolia deployment — MetaMask

**Do not deploy to Ethereum Mainnet yet.**

1. Run `npm install`, `npm run compile`, and `npm test` from this folder. Stop if any command fails.
2. Open Remix at https://remix.ethereum.org and create `VOIDGenesis001.sol` using the source in `contracts/`.
3. Resolve OpenZeppelin imports using version 5.0.2; compile with Solidity 0.8.24 and optimizer enabled (200 runs).
4. In MetaMask select Sepolia and verify the active address is `0x346deF0E597743790b71a9156C8A680FC76346aA`.
5. Use Injected Provider - MetaMask, deploy `VOIDGenesis001`, and pass the same wallet as `initialOwner`. Review the wallet prompt and sign only if network, account and gas are correct.
6. Save the deployed contract address and transaction hash. Do not mint until the HTML, preview image and final metadata JSON are uploaded to IPFS and each URI has been opened and checked.
7. Call `mintGenesis` once with the approved recipient and the real `ipfs://` metadata URI. Verify `ownerOf(1)`, `tokenURI(1)` and `minted()`.

Never paste seed phrases or private keys into ChatGPT, GitHub or Remix. Mainnet deployment and minting require separate explicit approval.