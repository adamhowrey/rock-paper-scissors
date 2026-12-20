// Selects rock, paper, or scissors based on a random number 
function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    let choice = "";

    if (num === 0) {
        choice = "rock";
    }
    else if (num === 1) {
        choice = "paper";
    }
    else if (num == 2) {
        choice = "scissors";
    }
    return choice;
}
function getHumanChoice() {
    let choice = prompt("Enter your choice, human: ").toLowerCase();
    while (choice != "rock" && choice != "paper" && choice != "scissors") {
        choice = prompt("Choose rock, paper, or scissors please: ").toLowerCase();
    }
    return choice;
}
// Responsible for playing each round and handles all game mechanics
function playRound() {
    let roundStats = {
        humanWins: false,
        tie: false,
        winningObj: "",
        losingObj: "",
        playerChoice: getHumanChoice(),
        computerChoice: getComputerChoice()
    }
    if (roundStats.playerChoice === "rock") {
        if (roundStats.computerChoice === "scissors") {
            roundStats.humanWins = true;
            roundStats.winningObj = "rock";
            roundStats.losingObj = "scissors";
        }
        else if (roundStats.computerChoice === "rock") {
            roundStats.tie = true;
        }
        else {
            roundStats.winningObj = "paper";
            roundStats.losingObj = "rock";
        }
    }
    else if (roundStats.playerChoice === "paper") {
        if (roundStats.computerChoice === "rock") {
            roundStats.humanWins = true;
            roundStats.winningObj = "paper";
            roundStats.losingObj = "rock";
        }
        else if (roundStats.computerChoice === "paper") {
            roundStats.tie = true;
        }
        else {
            roundStats.winningObj = "scissors";
            roundStats.losingObj = "paper";
        }
    }
    else if (roundStats.playerChoice === "scissors") {
        if (roundStats.computerChoice === "paper") {
            roundStats.humanWins = true;
            roundStats.winningObj = "scissors";
            roundStats.losingObj = "paper";
        }
        else if (roundStats.computerChoice === "scissors") {
            roundStats.tie = true;
        }
        else {
            roundStats.winningObj = "rock";
            roundStats.losingObj = "scissors";
        }
    }
    return roundStats;
}
// Controls the flow of the game and displays messages to the user
function playGame() {
    let gameStats;
    let humanScore = 0;
    let compScore = 0;
    for (let i = 0; i < 5; i++) {
        gameStats = playRound();
        console.log("Round: ", i + 1);
        console.log("Human choice: " + gameStats.playerChoice);
        console.log("Computer choice: " + gameStats.computerChoice);

        if (gameStats.humanWins) {
            console.log("You win! ");
            console.log(gameStats.winningObj + " beats " + gameStats.losingObj);
            humanScore++;
        }
        else if (gameStats.tie) {
            console.log("Uh oh, it's a tie!");
        }
        else {
            console.log("You lose! ");
            console.log(gameStats.winningObj + " beats " + gameStats.losingObj);
            compScore++;
        }
        console.log("Human score: ", humanScore);
        console.log("Computer score: ", compScore);
    }
    if (humanScore > compScore) {
        console.log("You win!");
    }
    else if (humanScore < compScore) {
        console.log("You lose!");
    }
    else {
        console.log("It's a tie!");
    }
    console.log("GAME OVER");
}
playGame();
