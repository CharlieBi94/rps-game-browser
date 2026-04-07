const moves = ["Rock", "Paper", "Scissors"];

let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let computerMove = moves[Math.floor(Math.random() * 3)];
  return computerMove;
}

function getHumanChoice() {
  let moveIndex = parseInt(
    window.prompt("Enter your move (1=Rock, 2=Paper, 3=Scissors): "),
  );

  return moves[moveIndex - 1];
}

function playRound(computerChoice, humanChoice) {
  let playerWon = false;
  // Check for tie
  if (computerChoice == humanChoice) {
    console.log(`Both players played ${computerChoice}, it's a tie!`);
    return;
  }
  if (computerChoice == moves[0]) {
    if (humanChoice == moves[1]) {
      console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
      playerWon = true;
    } else {
      console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
      playerWon = false;
    }
  } else if (computerChoice == moves[2]) {
    if (humanChoice == moves[2]) {
      console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
      playerWon = true;
    } else {
      console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
      playerWon = false;
    }
  } else {
    //Scissors
    if (humanChoice == moves[0]) {
      console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
      playerWon = true;
    } else {
      console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
      playerWon = false;
    }
  }

  if (playerWon) {
    playerScore++;
  } else {
    computerScore++;
  }
}

function showScore() {
  console.log(`Your score: ${playerScore} Computer Score: ${computerScore}`);
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound(getComputerChoice(), getHumanChoice());
    showScore();
  }
}

// Generate random move for computer

// Ask user for their move

// Evaluate result

// Show score

// Start new round

playGame();
