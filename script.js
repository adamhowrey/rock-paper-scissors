let computerScore = 0;
let humanScore = 0;

function getComputerChoice() {
    let num = Math.floor(Math.random() * 3);
    let compChoice = "";

    if (num === 0) {
        compChoice = "rock";
    }
    else if (num === 1) {
        compChoice = "paper";
    }
    else {
        compChoice = "scissors";
    }
    return compChoice;
}
console.log(getComputerChoice());

function getHumanChoice() {
    let humChoice = prompt("Enter your choice, human: ");
    return humChoice;
}

console.log(getHumanChoice());