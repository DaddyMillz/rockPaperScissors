function getComputerChoice() {
    const choices = ["rock", "paper", "scicssors"];
    return choices[Math.floor(Math.random () * choices.length)];
}

const computerChoice = getComputerChoice();

function getHumanChoice () {
    const userInput = prompt ("Enter your choice; rock, paper or scissors");
    return userInput.toLowerCase ();
}


let humanScore = 0;
let computerScore = 0;

function playRound() {
  const humanChoice = getHumanChoice();
  const computerChoice = getComputerChoice();

  console.log(`You chose: ${humanChoice}`);
  console.log(`Computer chose: ${computerChoice}`);

  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } 
  else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log("You win this round!");
    humanScore++;
  } 
  else {
    console.log(`You lose`);
    computerScore++;
  }

  console.log(`Score — You: ${humanScore}, Computer: ${computerScore}`);


console.log("======Next Round=======");
} 

function playGame() {
    for (let i = 1; i <= 5; i++) {
    console.log(`Round ${i}`);
     playRound();
    } 

 console.log("Final Results:");
 console.log(`You: ${humanScore}, Computer: ${computerScore}`); 
 if (humanScore > computerScore) {
     console.log("You won the game! 🏆");
 } else if (humanScore < computerScore) {
 console.log("Computer won the game! 🤖");
 } else {
 console.log("It's a tie overall!");
}
}

