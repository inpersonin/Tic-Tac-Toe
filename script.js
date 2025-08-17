const gameBoard = (function() {
  const board = [];

  function init() {
    board.length = 0;
    for (let i = 0; i < 9; i++) {
      board.push(null);
    }
  }

  function getBoard() {
    return board;
  }

  return {
    init,
    getBoard
  };
})();

function player(playerName, age) {
  return {
    playerName,
    age,
    greet() {
      alert(`🎉 Congratulations, ${this.playerName}! You won!!`);
    }
  };
}

const name1 = prompt("Enter your name:");
const age1 = prompt("Enter your age:");
const name2 = prompt("Enter your name:");
const age2 = prompt("Enter your age:");

const player1 = player(name1, age1);
const player2 = player(name2, age2);

let currentPlayer = "X";


function game() {
  gameBoard.init();
  console.log("Game started!");
}
game();

const container = document.createElement("div");
container.id = "game-container";
container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(3, 100px)";
container.style.gridGap = "5px";
document.body.appendChild(container);

for (let i = 0; i < 9; i++) {
  const button = document.createElement("button");
  button.style.width = "100px";
  button.style.height = "100px";
  button.style.fontSize = "24px";
  button.dataset.index = i;

  button.addEventListener("click", function () {
    if (button.textContent === "") {
      const index = parseInt(button.dataset.index);
      button.textContent = currentPlayer;
      gameBoard.getBoard()[index] = currentPlayer;

      const winner = checkWinner(gameBoard.getBoard());
      if (winner) {
        if (winner === "X") {
          player1.greet();
        } else {
          player2.greet();
        }
        container.querySelectorAll("button").forEach(btn => btn.disabled = true);
        return;
      }

      if (!gameBoard.getBoard().includes(null)) {
        alert("It's a draw!");
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        return;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
    }
  });

  container.appendChild(button);
}

function checkWinner(board) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

const resetButton = document.createElement("button");
resetButton.id = "reset-btn";
resetButton.textContent = "Reset Game";
resetButton.style.marginTop = "20px";
document.body.appendChild(resetButton);

resetButton.addEventListener("click", () => {
  gameBoard.init();

  const buttons = container.querySelectorAll("button");
  buttons.forEach(button => {
    button.textContent = "";
    button.disabled = false;
  });

  
  console.log("Game reset!");
});
