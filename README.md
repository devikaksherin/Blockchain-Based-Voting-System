# Blockchain-Based Voting System

## Overview

A blockchain-based voting prototype developed using Solidity and Hardhat.

The system demonstrates candidate registration, voter eligibility, election-state management, one-vote-per-wallet enforcement, transparent vote counting, and auditable election results.

> **Educational Disclaimer:** This is an educational prototype using dummy voters and local blockchain accounts. It is not intended for governmental or public elections.

## Objectives

- Register election candidates.
- Register eligible voter wallet addresses.
- Control the election lifecycle.
- Allow each registered voter to vote only once.
- Prevent unauthorized and duplicate voting.
- Count votes through the smart contract.
- Provide verifiable election results.
- Test the voting logic using Hardhat and Ethers.js.

## Technology Stack

- Solidity
- Hardhat 3
- Ethers.js
- Mocha
- Chai
- Node.js
- Local Hardhat blockchain
- GitHub

## Project Actors

### Admin / Election Authority

The administrator can:

- Register candidates
- Register eligible voters
- Start the election
- End the election
- View final results

### Voter

A registered voter can:

- Check eligibility
- View candidates
- Cast one vote
- View election status

## Election Lifecycle

The election has three states:

```text
NOT_STARTED
     |
     v
  ACTIVE
     |
     v
   ENDED
NOT_STARTED
Candidates and voters can be configured. Voting is not allowed.
ACTIVE
Registered voters can cast their votes.
ENDED
Voting is stopped and final results can be viewed.
Voting Logic
Before accepting a vote, the smart contract verifies that:
The election is active.
The voter is registered.
The voter has not already voted.
The candidate ID is valid.
After a successful vote, the voter's hasVoted status is updated and the candidate's vote count is increased.
Double-Voting Prevention
The contract maintains voter information including:
isRegistered
hasVoted
When a voter successfully votes, hasVoted becomes true.
A second vote from the same wallet is rejected.
Security Controls
The prototype demonstrates:
Admin-only election management
Registered-voter checking
One-vote-per-wallet enforcement
Candidate validation
Election-state restrictions
Smart-contract-controlled vote counting
Architecture
              USER
               |
               v
        Voting Application
               |
               v
        Voting Smart Contract
        /        |        \
       /         |         \
Candidate     Voter      Election
 Registry     Registry     State
       \         |         /
        \        |        /
             Vote Count
                |
                v
           Final Results
Folder Structure
Blockchain-Based-Voting-System/
│
├── contracts/
│   └── VotingSystem.sol
│
├── scripts/
│   ├── deploy.js
│   ├── setup.js
│   ├── startElection.js
│   ├── vote.js
│   ├── endElection.js
│   ├── results.js
│   └── unregisteredVote.js
│
├── test/
│   └── VotingSystem.test.js
│
├── README.md
├── package.json
└── hardhat.config.ts
Installation
Clone the repository and install dependencies:
npm install
Compile the smart contract:
npx hardhat compile
Local Blockchain
Start the local Hardhat blockchain:
npx hardhat node
Keep the local blockchain terminal running.
In another terminal, deploy the contract:
npx hardhat run scripts/deploy.js --network localhost
Testing
Run the automated test suite:
npx hardhat test
The tests cover important voting functionality including:
Contract deployment
Candidate registration
Voter registration
Election activation
Successful voting
Double-voting prevention
Unregistered voter rejection
Invalid candidate rejection
Election ending
Winner calculation
Demonstrated Workflow
The prototype was tested through the following flow:
Deploy Contract
      ↓
Register Candidates
      ↓
Register Voters
      ↓
Start Election
      ↓
Voter 1 → Alice
      ↓
Voter 2 → Bob
      ↓
Voter 3 → Charlie
      ↓
Reject Second Vote
      ↓
End Election
      ↓
Display Results
Privacy Limitations
This educational prototype does not provide full ballot secrecy.
Public blockchain transactions can potentially reveal voting-related behavior, and wallet ownership does not by itself prove real-world voter identity.
Production voting systems would require additional privacy and identity mechanisms such as:
Zero-knowledge proofs
Anonymous credentials
Commit-reveal voting
Decentralized identity
Encrypted ballots
Limitations
Uses a local blockchain for demonstration.
Uses dummy wallet addresses.
Does not provide real-world voter identity verification.
Does not provide complete ballot secrecy.
Requires further security auditing before any real-world use.
Future Improvements
Possible improvements include:
React-based Web3 frontend
MetaMask integration
Privacy-preserving voting
Zero-knowledge proofs
Decentralized identity
Better election administration
Event-based analytics
Professional smart-contract security auditing
Learning Outcomes
This project provided practical experience with:
Blockchain fundamentals
Solidity
Smart contracts
Ethereum accounts
Wallet-based identity
Access control
Solidity mappings and structs
Election state management
Ethers.js
Hardhat
Automated testing
Blockchain transaction handling
Security considerations
Results
The local prototype successfully demonstrated:
Smart-contract compilation
Contract deployment
Candidate registration
Voter registration
Election activation
Successful voting
Double-vote rejection
Election completion
Vote counting
Final result calculation
Author
Devika.K.S
Educational Blockchain Voting System Project
