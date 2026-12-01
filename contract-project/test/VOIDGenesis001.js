const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('VOIDGenesis001', function () {
  async function deployFixture() {
    const [owner, collector, other] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory('VOIDGenesis001');
    const contract = await Factory.deploy(owner.address);
    await contract.waitForDeployment();
    return { contract, owner, collector, other };
  }

  it('uses the approved collection name and symbol', async function () {
    const { contract } = await deployFixture();
    expect(await contract.name()).to.equal('VØID — GENESIS');
    expect(await contract.symbol()).to.equal('VOID');
  });

  it('allows the owner to mint token #1 to the selected collector', async function () {
    const { contract, owner, collector } = await deployFixture();
    const uri = 'ipfs://bafy-example/metadata.json';
    await expect(contract.connect(owner).mintGenesis(collector.address, uri))
      .to.emit(contract, 'Transfer').withArgs(ethers.ZeroAddress, collector.address, 1n);
    expect(await contract.ownerOf(1)).to.equal(collector.address);
    expect(await contract.tokenURI(1)).to.equal(uri);
    expect(await contract.minted()).to.equal(true);
  });

  it('rejects a second mint', async function () {
    const { contract, collector } = await deployFixture();
    await contract.mintGenesis(collector.address, 'ipfs://bafy-example/metadata.json');
    await expect(contract.mintGenesis(collector.address, 'ipfs://bafy-example/metadata.json'))
      .to.be.revertedWithCustomError(contract, 'AlreadyMinted');
  });

  it('rejects minting by a non-owner', async function () {
    const { contract, collector, other } = await deployFixture();
    await expect(contract.connect(other).mintGenesis(collector.address, 'ipfs://bafy-example/metadata.json'))
      .to.be.revertedWithCustomError(contract, 'OwnableUnauthorizedAccount');
  });

  it('rejects the zero address and an empty metadata URI', async function () {
    const { contract, collector } = await deployFixture();
    await expect(contract.mintGenesis(ethers.ZeroAddress, 'ipfs://bafy-example/metadata.json'))
      .to.be.revertedWithCustomError(contract, 'InvalidRecipient');
    await expect(contract.mintGenesis(collector.address, ''))
      .to.be.revertedWithCustomError(contract, 'EmptyTokenURI');
  });
});
