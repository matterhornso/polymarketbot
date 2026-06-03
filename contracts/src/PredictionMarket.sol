// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PredictionMarket {
    struct Market {
        string question;
        uint256 endTime;
        bool resolved;
        bool outcome; // true = Yes, false = No
        uint256 yesPool;
        uint256 noPool;
        address creator;
    }

    uint256 public nextMarketId;
    mapping(uint256 => Market) public markets;
    // marketId => user => isYes => amount
    mapping(uint256 => mapping(address => mapping(bool => uint256))) public positions;

    event MarketCreated(uint256 indexed id, string question, uint256 endTime);
    event SharesPurchased(uint256 indexed id, address indexed buyer, bool isYes, uint256 amount);
    event MarketResolved(uint256 indexed id, bool outcome);
    event WinningsClaimed(uint256 indexed id, address indexed claimer, uint256 payout);

    function createMarket(string calldata question, uint256 endTime) external {
        require(endTime > block.timestamp, "End time must be in future");
        markets[nextMarketId] = Market(question, endTime, false, false, 0, 0, msg.sender);
        emit MarketCreated(nextMarketId, question, endTime);
        nextMarketId++;
    }

    function buyShares(uint256 marketId, bool isYes) external payable {
        Market storage m = markets[marketId];
        require(m.endTime > 0, "Market does not exist");
        require(block.timestamp < m.endTime, "Market ended");
        require(!m.resolved, "Already resolved");
        require(msg.value > 0, "Must send ETH");

        if (isYes) {
            m.yesPool += msg.value;
        } else {
            m.noPool += msg.value;
        }
        positions[marketId][msg.sender][isYes] += msg.value;
        emit SharesPurchased(marketId, msg.sender, isYes, msg.value);
    }

    function resolveMarket(uint256 marketId, bool outcome) external {
        Market storage m = markets[marketId];
        require(msg.sender == m.creator, "Only creator");
        require(block.timestamp >= m.endTime, "Not ended yet");
        require(!m.resolved, "Already resolved");
        m.resolved = true;
        m.outcome = outcome;
        emit MarketResolved(marketId, outcome);
    }

    function claimWinnings(uint256 marketId) external {
        Market storage m = markets[marketId];
        require(m.resolved, "Not resolved");
        uint256 userStake = positions[marketId][msg.sender][m.outcome];
        require(userStake > 0, "No winnings");

        positions[marketId][msg.sender][m.outcome] = 0;

        uint256 winningPool = m.outcome ? m.yesPool : m.noPool;
        uint256 totalPool = m.yesPool + m.noPool;
        uint256 payout = (userStake * totalPool) / winningPool;

        (bool ok, ) = msg.sender.call{value: payout}("");
        require(ok, "Transfer failed");
        emit WinningsClaimed(marketId, msg.sender, payout);
    }

    function getMarket(uint256 marketId) external view returns (
        string memory question,
        uint256 endTime,
        bool resolved,
        bool outcome,
        uint256 yesPool,
        uint256 noPool,
        address creator
    ) {
        Market storage m = markets[marketId];
        return (m.question, m.endTime, m.resolved, m.outcome, m.yesPool, m.noPool, m.creator);
    }
}
