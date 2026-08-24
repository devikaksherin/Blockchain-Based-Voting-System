import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    const contractAddress =
        "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const voting = await ethers.getContractAt(
        "VotingSystem",
        contractAddress
    );

    const candidates = await voting.getAllCandidates();

    console.log("\n===== FINAL RESULTS =====");

    for (const candidate of candidates) {
        console.log(
            `${candidate.id}: ${candidate.name} - ${candidate.voteCount} vote(s)`
        );
    }

    const winner = await voting.getWinner();

    console.log("\n===== WINNER =====");
    console.log("Candidate:", winner[1]);
    console.log("Votes:", winner[2].toString());
    console.log("Tie:", winner[3]);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});