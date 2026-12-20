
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
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

// YOUR TURN
gameCells.forEach((cell) => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);

        if (!gameActive || gameBoard[index] !== "") return;

        makeMove(index, "X");

        if (gameActive) {
            gameStatus.textContent = "Mochi is thinking... ♡";
            setTimeout(computerMove, 500);
        }
    });
});

function makeMove(index, player) {
    gameBoard[index] = player;
    gameCells[index].textContent = player;
    gameCells[index].disabled = true;

    checkWinner(player);
}

// COMPUTER'S TURN
function computerMove() {
    if (!gameActive) return;

    let move = findBestMove("O");

    if (move === -1) {
        move = findBestMove("X");
    }

    if (move === -1) {
        const emptyCells = gameBoard
            .map((value, index) => value === "" ? index : -1)
            .filter(index => index !== -1);

        move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }

    if (move !== undefined && move !== -1) {
        makeMove(move, "O");
    }

    if (gameActive) {
        gameStatus.textContent = "Your turn! ♡";
    }
}

function findBestMove(player) {
    for (const combination of winningCombinations) {
        const empty = combination.filter(index => gameBoard[index] === "");
        const filled = combination.filter(index => gameBoard[index] === player);

        if (filled.length === 2 && empty.length === 1) {
            return empty[0];
        }
    }

    return -1;
}

function checkWinner(player) {
    const winningCombo = winningCombinations.find(combo =>
        combo.every(index => gameBoard[index] === player)
    );

    if (winningCombo) {
        gameActive = false;

        winningCombo.forEach(index => {
            gameCells[index].classList.add("winning-cell");
        });

        if (player === "X") {
            xScore++;
            xScoreDisplay.textContent = xScore;
            gameStatus.textContent = "You beat Mochi!! 🎉♡";
        } else {
            oScore++;
            oScoreDisplay.textContent = oScore;
            gameStatus.textContent = "Mochi wins! Better luck next time ♡";
        }

        return;
    }

    if (!gameBoard.includes("")) {
        gameActive = false;
        gameStatus.textContent = "It's a draw! Good game ♡";
    }
}

// RESTART
function resetGame() {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    gameCells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("winning-cell");
    });

    gameStatus.textContent = "Your turn! You are X ✿";
}

restartGame.addEventListener("click", resetGame);

gameStatus.textContent = "Your turn! You are X ✿";
