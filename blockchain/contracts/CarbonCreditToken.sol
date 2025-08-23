// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract CarbonCreditToken is ERC20, Ownable, Pausable {
    
    struct CarbonProject {
        string projectId;
        uint256 carbonAmount;
        string metadata;
        uint256 timestamp;
        address creator;
        bool verified;
        uint256 validationScore;
    }
    
    mapping(string => CarbonProject) public projects;
    mapping(address => uint256) public creatorCredits;
    
    uint256 public totalCarbonCredits;
    uint256 public totalProjects;
    
    event CarbonCreditMinted(
        string indexed projectId,
        uint256 carbonAmount,
        address indexed creator,
        uint256 timestamp
    );
    
    event ProjectVerified(
        string indexed projectId,
        uint256 validationScore,
        address indexed verifier
    );
    
    constructor() ERC20("TerraTrust Carbon Credit", "TTCC") {
        totalCarbonCredits = 0;
        totalProjects = 0;
    }
    
    modifier onlyVerifiedProject(string memory projectId) {
        require(projects[projectId].verified, "Project not verified");
        _;
    }
    
    function mintCarbonCredit(
        string memory projectId,
        uint256 carbonAmount,
        string memory metadata
    ) external whenNotPaused returns (bool) {
        require(bytes(projectId).length > 0, "Project ID cannot be empty");
        require(carbonAmount > 0, "Carbon amount must be greater than 0");
        require(projects[projectId].timestamp == 0, "Project already exists");
        
        // Create new project
        projects[projectId] = CarbonProject({
            projectId: projectId,
            carbonAmount: carbonAmount,
            metadata: metadata,
            timestamp: block.timestamp,
            creator: msg.sender,
            verified: false,
            validationScore: 0
        });
        
        totalProjects++;
        
        emit CarbonCreditMinted(projectId, carbonAmount, msg.sender, block.timestamp);
        
        return true;
    }
    
    function verifyProject(
        string memory projectId,
        uint256 validationScore
    ) external onlyOwner {
        require(projects[projectId].timestamp > 0, "Project does not exist");
        require(validationScore >= 70, "Validation score too low");
        
        CarbonProject storage project = projects[projectId];
        project.verified = true;
        project.validationScore = validationScore;
        
        // Mint tokens based on carbon amount and validation score
        uint256 tokensToMint = (project.carbonAmount * validationScore) / 100;
        
        _mint(project.creator, tokensToMint);
        creatorCredits[project.creator] += tokensToMint;
        totalCarbonCredits += project.carbonAmount;
        
        emit ProjectVerified(projectId, validationScore, msg.sender);
    }
    
    function getProject(string memory projectId) external view returns (
        uint256 carbonAmount,
        string memory metadata,
        uint256 timestamp,
        address creator,
        bool verified,
        uint256 validationScore
    ) {
        CarbonProject memory project = projects[projectId];
        return (
            project.carbonAmount,
            project.metadata,
            project.timestamp,
            project.creator,
            project.verified,
            project.validationScore
        );
    }
    
    function getTotalCarbonCredits() external view returns (uint256) {
        return totalCarbonCredits;
    }
    
    function getCreatorCredits(address creator) external view returns (uint256) {
        return creatorCredits[creator];
    }
    
    function pause() external onlyOwner {
        _pause();
    }
    
    function unpause() external onlyOwner {
        _unpause();
    }
    
    function transfer(address to, uint256 amount) public virtual override whenNotPaused returns (bool) {
        return super.transfer(to, amount);
    }
    
    function transferFrom(address from, address to, uint256 amount) public virtual override whenNotPaused returns (bool) {
        return super.transferFrom(from, to, amount);
    }
} 