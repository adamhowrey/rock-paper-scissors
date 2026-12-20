let computerScore = 0;
let humanScore = 0;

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
    console.log("Computer choice: ", choice);

    return choice;
}

function getHumanChoice() {
    let choice = prompt("Enter your choice, human: ").toLowerCase();
    console.log("Human choice: ", choice);
    return choice;
}

function playRound(humanChoice, computerChoice) {
    let humanWins = false;
    let tie = false;

    if (humanChoice === "rock") {
        if (computerChoice === "scissors") {
            humanWins = true;
            console.log("You win! Rock beats scissors.");
        }
        else if (computerChoice === "rock") {
            tie = true;
        }
        else {
            console.log("You lose! Paper beats rock.");
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            humanWins = true;
            console.log("You win! Paper beats rock.");
        }
        else if (computerChoice === "paper") {
            tie = true;
        }
        else {
            console.log("You lose! Scissors beats paper.");
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "paper") {
            humanWins = true;
            console.log("You win! Scissors beat paper.");
        }
        else if (computerChoice === "scissors") {
            tie = true;
        }
        else {
            console.log("You lose! Rock beats scissors.");
        }
    }

    if (humanWins) {
        humanScore++;
    }
    else if (tie) {
        console.log("Uh oh, it's a tie!");
    }
    else {
        computerScore++;
    }
 
    console.log("Human score: ", humanScore);
    console.log("Computer score: ", computerScore);
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        console.log("Round: ", i + 1);
        playRound(getHumanChoice(), getComputerChoice());
    }
    if (humanScore > computerScore) {
        console.log("You win!");
    }
    else if (humanScore < computerScore) {
        console.log("You lose!");
    }
    else {
        console.log("It's a tie!");
    }
    console.log("GAME OVER");
}

playGame();
