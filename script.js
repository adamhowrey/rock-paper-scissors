function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    let choice = "";

    if (num === 0) {
        choice = "rock";
    }
    else if (num === 1) {
        choice = "paper";
    }
    else {
        choice = "scissors";
    }
    return choice;
}
function getHumanChoice() {
    let choice = prompt("Enter your choice, human: ").toLowerCase();
    return choice;
}
function playRound(humanChoice, computerChoice) {
    let gameStats = {
        humanWins: false,
        tie: false,
        winThing: "",
        loseThing: "",
        playerChoice: humanChoice,
        cpuChoice: computerChoice
    }
    if (humanChoice === "rock") {
        if (computerChoice === "scissors") {
            gameStats.humanWins = true;
            gameStats.winThing = "rock";
            gameStats.loseThing = "scissors";
        }
        else if (computerChoice === "rock") {
            gameStats.tie = true;
        }
        else {
            gameStats.winThing = "paper";
            gameStats.loseThing = "rock";
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            gameStats.humanWins = true;
            gameStats.winThing = "paper";
            gameStats.loseThing = "rock";
        }
        else if (computerChoice === "paper") {
            gameStats.tie = true;
        }
        else {
            gameStats.winThing = "scissors";
            gameStats.loseThing = "paper";
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "paper") {
            gameStats.humanWins = true;
            gameStats.winThing = "scissors";
            gameStats.loseThing = "paper";
        }
        else if (computerChoice === "scissors") {
            gameStats.tie = true;
        }
        else {
            gameStats.winThing = "rock";
            gameStats.loseThing = "scissors";
        }
    }
    return gameStats;
}
function playGame() {
    let roundStats;
    let humanScore = 0;
    let compScore = 0;
    for (let i = 0; i < 5; i++) {
        roundStats = playRound(getHumanChoice(), getComputerChoice());
        console.log("Round: ", i + 1);
        console.log("Human choice: " + roundStats.playerChoice);
        console.log("Computer choice: " + roundStats.cpuChoice);

        if (roundStats.humanWins) {
            console.log("You win! ");
            console.log(roundStats.winThing + " beats " + roundStats.loseThing);
            humanScore++;
        }
        else if (roundStats.tie) {
            console.log("Uh oh, it's a tie!");
        }
        else {
            console.log("You lose! ");
            console.log(roundStats.winThing + " beats " + roundStats.loseThing);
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
