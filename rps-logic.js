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
const battleLog = document.getElementById("battle-log");
function logBattleResult(content) {
  const eventLog = document.createElement("p");
  eventLog.textContent = content;
  battleLog.appendChild(eventLog);
}
function playRound(computerChoice, humanChoice) {
  let playerWon = false;
  // Check for tie
  if (computerChoice == humanChoice) {
    logBattleResult(`Both players played ${computerChoice}, it's a tie!`);
    return;
  }
  if (computerChoice == moves[0]) {
    if (humanChoice == moves[1]) {
      logBattleResult(`You win! ${humanChoice} beats ${computerChoice}.`);
      playerWon = true;
    } else {
      logBattleResult(`You lose! ${computerChoice} beats ${humanChoice}.`);
      playerWon = false;
    }
  } else if (computerChoice == moves[2]) {
    if (humanChoice == moves[2]) {
      logBattleResult(`You win! ${humanChoice} beats ${computerChoice}.`);
      playerWon = true;
    } else {
      logBattleResult(`You lose! ${computerChoice} beats ${humanChoice}.`);
      playerWon = false;
    }
  } else {
    //Scissors
    if (humanChoice == moves[0]) {
      logBattleResult(`You win! ${humanChoice} beats ${computerChoice}.`);
      playerWon = true;
    } else {
      logBattleResult(`You lose! ${computerChoice} beats ${humanChoice}.`);
      playerWon = false;
    }
  }

  if (playerWon) {
    playerScore++;
  } else {
    computerScore++;
  }
}
const result = document.getElementById("result-score");
function showScore() {
  if (playerScore >= 5) {
    result.textContent = "Player wins! Refresh for a new game!";
  } else if (computerScore >= 5) {
    result.textContent = "Computer wins!  Refresh for a new game!";
  } else {
    result.textContent = `Your score: ${playerScore} Computer Score: ${computerScore}`;
  }
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound(getComputerChoice(), getHumanChoice());
    showScore();
  }
}
showScore();

//playGame();
const inputContainer = document.getElementById("selection");
inputContainer.addEventListener("click", function (event) {
  if (playerScore >= 5 || computerScore >= 5) return;
  playRound(getComputerChoice(), event.target.id);
  showScore();
});
