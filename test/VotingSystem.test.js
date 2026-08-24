import { expect } from "chai";
import { network } from "hardhat";

describe("VotingSystem", function () {

    let voting;
    let admin;
    let voter1;
    let voter2;
    let voter3;
    let unregistered;

    beforeEach(async function () {
        const { ethers } = await network.connect();

        [
            admin,
            voter1,
            voter2,
            voter3,
            unregistered
        ] = await ethers.getSigners();

        const VotingSystem =
            await ethers.getContractFactory("VotingSystem");

        voting = await VotingSystem.deploy(
            "Student Council Election"
        );

        await voting.waitForDeployment();

        // Add candidates
        await voting.addCandidate("Alice");
        await voting.addCandidate("Bob");
        await voting.addCandidate("Charlie");

        // Register voters
        await voting.registerVoter(voter1.address);
        await voting.registerVoter(voter2.address);
        await voting.registerVoter(voter3.address);
    });

    it("should deploy with admin correctly", async function () {
        expect(await voting.admin()).to.equal(admin.address);
    });

    it("should add candidates", async function () {
        expect(await voting.getCandidateCount()).to.equal(3);
    });

    it("should register voters", async function () {
        const status =
            await voting.getVoterStatus(voter1.address);

        expect(status[0]).to.equal(true);
        expect(status[1]).to.equal(false);
    });

    it("should start the election", async function () {
        await voting.startElection();

        expect(await voting.getElectionStatus()).to.equal(1);
    });

    it("should allow a registered voter to vote", async function () {
        await voting.startElection();

        await voting
            .connect(voter1)
            .vote(0);

        const candidate =
            await voting.getCandidate(0);

        expect(candidate[2]).to.equal(1);
    });

    it("should prevent double voting", async function () {
        await voting.startElection();

        await voting
            .connect(voter1)
            .vote(0);

        await expect(
            voting
                .connect(voter1)
                .vote(1)
        ).to.be.revertedWith(
            "Voter has already voted"
        );
    });

    it("should reject an unregistered voter", async function () {
        await voting.startElection();

        await expect(
            voting
                .connect(unregistered)
                .vote(0)
        ).to.be.revertedWith(
            "Voter is not registered"
        );
    });

    it("should reject an invalid candidate", async function () {
        await voting.startElection();

        await expect(
            voting
                .connect(voter1)
                .vote(99)
        ).to.be.revertedWith(
            "Invalid candidate"
        );
    });

    it("should end the election", async function () {
        await voting.startElection();
        await voting.endElection();

        expect(await voting.getElectionStatus()).to.equal(2);
    });

    it("should calculate the winner", async function () {
        await voting.startElection();

        await voting.connect(voter1).vote(0);
        await voting.connect(voter2).vote(0);
        await voting.connect(voter3).vote(1);

        await voting.endElection();

        const winner =
            await voting.getWinner();

        expect(winner[1]).to.equal("Alice");
        expect(winner[2]).to.equal(2);
        expect(winner[3]).to.equal(false);
    });
});