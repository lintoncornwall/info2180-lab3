// INFO2180 Lab 3 - Tic Tac Toe
// Author: <Your Name>
// Date: <Date>

// Run the game setup after the DOM has fully loaded
window.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("board");
  const squares = board.querySelectorAll("div");
  const status = document.getElementById("status");
  const newGameBtn = document.querySelector(".btn");

  let currentPlayer = "X"; // X always starts
  let gameActive = true; // Used to prevent playing after win
  let boardState = Array(9).fill(null); // Keep track of moves

  // ---------------- Exercise 1: Layout the board ----------------
  squares.forEach((square) => {
    square.classList.add("square");
  });

  // ---------------- Exercise 2 & 6: Add X or O and prevent overwriting ----------------
  squares.forEach((square, index) => {
    square.addEventListener("click", () => {
      if (!gameActive || boardState[index] !== null) return;

      square.textContent = currentPlayer;
      square.classList.add(currentPlayer);
      boardState[index] = currentPlayer;

      // Check winner after each move
      if (checkWinner()) {
        status.textContent = `Congratulations! ${currentPlayer} is the Winner!`;
        status.classList.add("you-won");
        gameActive = false;
        return;
      }

      // Switch player
      currentPlayer = currentPlayer === "X" ? "O" : "X";
    });

    // ---------------- Exercise 3: Hover effect ----------------
    square.addEventListener("mouseenter", () => {
      if (!boardState[index] && gameActive) {
        square.classList.add("hover");
      }
    });

    square.addEventListener("mouseleave", () => {
      square.classList.remove("hover");
    });
  });

  // ---------------- Exercise 5: Restart the game ----------------
  newGameBtn.addEventListener("click", () => {
    boardState.fill(null);
    squares.forEach((square) => {
      square.textContent = "";
      square.classList.remove("X", "O", "hover");
    });
    status.textContent = "Move your mouse over a square and click to play an X or an O.";
    status.classList.remove("you-won");
    currentPlayer = "X";
    gameActive = true;
  });

  // ---------------- Exercise 4: Check for winner ----------------
  function checkWinner() {
    const winningCombos = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    return winningCombos.some((combo) => {
      const [a, b, c] = combo;
      return (
        boardState[a] &&
        boardState[a] === boardState[b] &&
        boardState[a] === boardState[c]
      );
    });
  }
});
