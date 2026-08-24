import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    const [admin, voter1, voter2, voter3] =
        await ethers.getSigners();

    const contractAddress =
    "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const voting = await ethers.getContractAt(
        "VotingSystem",
        contractAddress
    );

    console.log("Admin:", admin.address);

    // Add candidates
    await (await voting.addCandidate("Alice")).wait();
    await (await voting.addCandidate("Bob")).wait();
    await (await voting.addCandidate("Charlie")).wait();

    console.log("3 candidates added.");

    // Register voters
    await (await voting.registerVoter(voter1.address)).wait();
    await (await voting.registerVoter(voter2.address)).wait();
    await (await voting.registerVoter(voter3.address)).wait();

    console.log("3 voters registered.");

    console.log("Voter 1:", voter1.address);
    console.log("Voter 2:", voter2.address);
    console.log("Voter 3:", voter3.address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});