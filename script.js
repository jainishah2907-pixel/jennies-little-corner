function sayHello() {
    alert("Hey! Thanks for visiting my portfolio.");
}

/* TIC TAC TOE GAME */

const gameCells = document.querySelectorAll(".game-cell");
const gameStatus = document.getElementById("game-status");
const restartGame = document.getElementById("restart-game");

const xScoreDisplay = document.getElementById("x-score");
const oScoreDisplay = document.getElementById("o-score");

let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

let xScore = 0;
let oScore = 0;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

gameCells.forEach((cell) => {
    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (gameBoard[index] !== "" || !gameActive) {
            return;
        }

        gameBoard[index] = currentPlayer;
        cell.textContent = currentPlayer;
        cell.disabled = true;

        checkWinner();
    });
});

function checkWinner() {

    let winningCombo = null;

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            gameBoard[a] &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[a] === gameBoard[c]
        ) {
            winningCombo = combination;
            break;
        }
    }

    if (winningCombo) {

        gameActive = false;

        winningCombo.forEach(index => {
            gameCells[index].classList.add("winning-cell");
        });

        if (currentPlayer === "X") {
            xScore++;
            xScoreDisplay.textContent = xScore;
        } else {
            oScore++;
            oScoreDisplay.textContent = oScore;
        }

        gameStatus.textContent =
            `Player ${currentPlayer} wins! Yayyy! ♡`;

        return;
    }

    if (!gameBoard.includes("")) {
        gameActive = false;
        gameStatus.textContent = "It's a draw! One more round? ♡";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    gameStatus.textContent =
        `Player ${currentPlayer}'s turn ✿`;
}

function resetGame() {

    gameBoard = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    gameCells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("winning-cell");
    });

    gameStatus.textContent = "Player X's turn ✿";
}

restartGame.addEventListener("click", resetGame);
