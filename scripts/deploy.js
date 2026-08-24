import { network } from "hardhat";

async function main() {
    const { ethers } = await network.connect();

    const [admin] = await ethers.getSigners();

    console.log("Deploying with admin:", admin.address);

    const VotingSystem =
        await ethers.getContractFactory("VotingSystem");

    const voting = await VotingSystem.deploy(
        "Student Council Election"
    );

    await voting.waitForDeployment();

    const address = await voting.getAddress();

    console.log("VotingSystem deployed to:", address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});