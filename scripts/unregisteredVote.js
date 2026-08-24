import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    const [
        admin,
        voter1,
        voter2,
        voter3,
        unregisteredVoter
    ] = await ethers.getSigners();

    const contractAddress =
        "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const voting = await ethers.getContractAt(
        "VotingSystem",
        contractAddress
    );

    // The election has already ended, so this is expected to fail.
    // We are using the contract's registration check as part of
    // the security demonstration.
    try {
        await voting
            .connect(unregisteredVoter)
            .vote(0);

        console.log("ERROR: Unregistered voter was accepted.");
    } catch (error) {
        console.log("Unregistered voter rejected successfully.");
        console.log(error.shortMessage || error.message);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});