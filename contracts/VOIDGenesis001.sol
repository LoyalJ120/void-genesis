// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// VØID — GENESIS | Nebula Core #001
// ERC-721 single-edition contract, built on OpenZeppelin Contracts 5.x.
// Review and test before any mainnet deployment.

import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract VOIDGenesis001 is ERC721URIStorage, Ownable {
    uint256 public constant TOKEN_ID = 1;
    bool public minted;

    error AlreadyMinted();
    error EmptyTokenURI();
    error InvalidRecipient();

    constructor(address initialOwner)
        ERC721(unicode"VØID — GENESIS", "VOID")
        Ownable(initialOwner)
    {}

    function mintGenesis(address recipient, string calldata metadataURI)
        external
        onlyOwner
    {
        if (minted) revert AlreadyMinted();
        if (recipient == address(0)) revert InvalidRecipient();
        if (bytes(metadataURI).length == 0) revert EmptyTokenURI();

        minted = true;
        _safeMint(recipient, TOKEN_ID);
        _setTokenURI(TOKEN_ID, metadataURI);
    }
}