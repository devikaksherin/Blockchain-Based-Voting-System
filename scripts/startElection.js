import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    const contractAddress =
        "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const voting = await ethers.getContractAt(
        "VotingSystem",
        contractAddress
    );

    const tx = await voting.startElection();
    await tx.wait();

    console.log("Election started successfully.");

    const state = await voting.getElectionStatus();

    console.log("Election state:", state.toString());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});