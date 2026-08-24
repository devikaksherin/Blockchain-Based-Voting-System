// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract VotingSystem {

    // -----------------------------
    // Election States
    // -----------------------------
    enum ElectionState {
        NOT_STARTED,
        ACTIVE,
        ENDED
    }

    // -----------------------------
    // Candidate Structure
    // -----------------------------
    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }

    // -----------------------------
    // Voter Structure
    // -----------------------------
    struct Voter {
        bool isRegistered;
        bool hasVoted;
    }

    // -----------------------------
    // State Variables
    // -----------------------------
    address public admin;
    string public electionName;

    ElectionState public electionState;

    uint256 public totalVotes;

    Candidate[] private candidates;

    mapping(address => Voter) private voters;

    // -----------------------------
    // Events
    // -----------------------------
    event CandidateAdded(
        uint256 indexed candidateId,
        string name
    );

    event VoterRegistered(
        address indexed voter
    );

    event ElectionStarted();

    event VoteRecorded(
        address indexed voter
    );

    event ElectionEnded();

    // -----------------------------
    // Admin Modifier
    // -----------------------------
    modifier onlyAdmin() {
        require(
            msg.sender == admin,
            "Only admin can perform this action"
        );
        _;
    }

    // -----------------------------
    // Constructor
    // -----------------------------
    constructor(string memory _electionName) {
        admin = msg.sender;
        electionName = _electionName;
        electionState = ElectionState.NOT_STARTED;
    }

    // -----------------------------
    // Add Candidate
    // -----------------------------
    function addCandidate(
        string memory _name
    ) external onlyAdmin {

        require(
            electionState == ElectionState.NOT_STARTED,
            "Election already started"
        );

        require(
            bytes(_name).length > 0,
            "Candidate name cannot be empty"
        );

        uint256 candidateId = candidates.length;

        candidates.push(
            Candidate({
                id: candidateId,
                name: _name,
                voteCount: 0
            })
        );

        emit CandidateAdded(candidateId, _name);
    }

    // -----------------------------
    // Register Voter
    // -----------------------------
    function registerVoter(
        address _voter
    ) external onlyAdmin {

        require(
            electionState == ElectionState.NOT_STARTED,
            "Election already started"
        );

        require(
            _voter != address(0),
            "Invalid voter address"
        );

        require(
            !voters[_voter].isRegistered,
            "Voter already registered"
        );

        voters[_voter] = Voter({
            isRegistered: true,
            hasVoted: false
        });

        emit VoterRegistered(_voter);
    }

    // -----------------------------
    // Start Election
    // -----------------------------
    function startElection() external onlyAdmin {

        require(
            electionState == ElectionState.NOT_STARTED,
            "Election already started or ended"
        );

        require(
            candidates.length >= 2,
            "At least two candidates required"
        );

        electionState = ElectionState.ACTIVE;

        emit ElectionStarted();
    }

    // -----------------------------
    // Vote
    // -----------------------------
    function vote(
        uint256 _candidateId
    ) external {

        require(
            electionState == ElectionState.ACTIVE,
            "Election is not active"
        );

        require(
            voters[msg.sender].isRegistered,
            "Voter is not registered"
        );

        require(
            !voters[msg.sender].hasVoted,
            "Voter has already voted"
        );

        require(
            _candidateId < candidates.length,
            "Invalid candidate"
        );

        voters[msg.sender].hasVoted = true;

        candidates[_candidateId].voteCount += 1;

        totalVotes += 1;

        // We intentionally do not include the candidate ID
        // in this event to avoid unnecessarily exposing
        // the voter's selected candidate in the event log.
        emit VoteRecorded(msg.sender);
    }

    // -----------------------------
    // End Election
    // -----------------------------
    function endElection() external onlyAdmin {

        require(
            electionState == ElectionState.ACTIVE,
            "Election is not active"
        );

        electionState = ElectionState.ENDED;

        emit ElectionEnded();
    }

    // -----------------------------
    // Get Candidate
    // -----------------------------
    function getCandidate(
        uint256 _candidateId
    )
        external
        view
        returns (
            uint256 id,
            string memory name,
            uint256 voteCount
        )
    {
        require(
            _candidateId < candidates.length,
            "Invalid candidate"
        );

        Candidate memory candidate = candidates[_candidateId];

        return (
            candidate.id,
            candidate.name,
            candidate.voteCount
        );
    }

    // -----------------------------
    // Get All Candidates
    // -----------------------------
    function getAllCandidates()
        external
        view
        returns (Candidate[] memory)
    {
        return candidates;
    }

    // -----------------------------
    // Get Winner
    // -----------------------------
    function getWinner()
        external
        view
        returns (
            uint256 winnerId,
            string memory winnerName,
            uint256 winnerVotes,
            bool isTie
        )
    {
        require(
            electionState == ElectionState.ENDED,
            "Election has not ended"
        );

        require(
            candidates.length > 0,
            "No candidates available"
        );

        uint256 highestVotes = 0;
        uint256 winningCandidate = 0;
        uint256 winners = 0;

        for (uint256 i = 0; i < candidates.length; i++) {

            if (candidates[i].voteCount > highestVotes) {

                highestVotes = candidates[i].voteCount;
                winningCandidate = i;
                winners = 1;

            } else if (
                candidates[i].voteCount == highestVotes &&
                highestVotes > 0
            ) {

                winners += 1;
            }
        }

        isTie = winners > 1;

        Candidate memory winner = candidates[winningCandidate];

        return (
            winner.id,
            winner.name,
            winner.voteCount,
            isTie
        );
    }

    // -----------------------------
    // Get Election State
    // -----------------------------
    function getElectionStatus()
        external
        view
        returns (ElectionState)
    {
        return electionState;
    }

    // -----------------------------
    // Check Voter
    // -----------------------------
    function getVoterStatus(
        address _voter
    )
        external
        view
        returns (
            bool isRegistered,
            bool hasVoted
        )
    {
        Voter memory voter = voters[_voter];

        return (
            voter.isRegistered,
            voter.hasVoted
        );
    }

    // -----------------------------
    // Get Candidate Count
    // -----------------------------
    function getCandidateCount()
        external
        view
        returns (uint256)
    {
        return candidates.length;
    }
}
