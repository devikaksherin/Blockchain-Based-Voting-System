import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    const [
        admin,
        voter1,
        voter2,
        voter3
    ] = await ethers.getSigners();

    const contractAddress =
        "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const voting = await ethers.getContractAt(
        "VotingSystem",
        contractAddress
    );

    // Voter 1 votes for Alice (candidate ID 0)
    const tx = await voting
        .connect(voter3)
        .vote(2);

    await tx.wait();

    console.log("Voter 3 successfully voted for Charlie.");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});