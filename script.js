const Gameboard = (() => {
    let gameboard = ["","","","","","","","",""];

    const getBoard = () => gameboard;

    const putMarker = (index, marker) => {
        if (gameboard[index] === ""){
            gameboard[index] = marker;
            return true;
        } return false;
    };

    const reset = () => {
        gameboard = ["","","","","","","","",""];
    }

    return {
        getBoard, putMarker, reset
    };
})();


const Player = (name, marker) => {
    return {name, marker}
};


const GameLogic = (() => {
    const players = [
        Player("Player 1", "X"),
        Player("Player 2", "O")
    ];

    let activePlayer = players[0];
    let gameOver = false;

    const getActivePlayer = () => activePlayer;
    const switchTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const checkWinner = () => {
        const board = Gameboard.getBoard();
        const winConditions = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ];
    
        for (let cond of winConditions) {
            const [a,b,c] = cond;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
            }
        }

        if (!board.includes("")) return "Tie";

        return null;
    };

    const playRound = (index) => {
        if (gameOver) return;

        if (Gameboard.putMarker(index, getActivePlayer().marker)) {
            const winner = checkWinner();
            if (winner) {
                gameOver = true;
            } else {
                switchTurn();
            }
        }
    };

    const restartGame = () => {
        Gameboard.reset();
        activePlayer = players[0];
        gameOver = false;
    };

    return { playRound, getActivePlayer, restartGame, checkWinner, getBoard: Gameboard.getBoard };
})();


const DisplayLogic = (function() {
    const gameBoardDiv = document.querySelector("#game-container");
    const msgbox = document.querySelector("#msgbox");
    const restartBtn = document.querySelector("#restart-btn");

    const renderBoard = () => {
        const board = Gameboard.getBoard();
        gameBoardDiv.innerHTML = "";

        board.forEach((cell, index) => {
            const cellElement = document.createElement("div");
            cellElement.classList.add("cell");
            cellElement.textContent = cell;
            cellElement.dataset.index = index;
            gameBoardDiv.appendChild(cellElement);
        });
    };

    const updateMsgBox = (message) => {
        msgbox.textContent = message;
    };

    gameBoardDiv.addEventListener("click", (e) => {
        if (e.target.classList.contains("cell")) {
            const index = parseInt(e.target.dataset.index);
            GameLogic.playRound(index);
            updateGameStatus();
            renderBoard();
        }
    });

    restartBtn.addEventListener("click", () => {
        GameLogic.restartGame();
        renderBoard();
        updateMsgBox(`${GameLogic.getActivePlayer().name}'s turn`);
    });

    const updateGameStatus = () => {
        const winner = GameLogic.checkWinner();
        const activePlayer = GameLogic.getActivePlayer();

        if (winner) {
            updateMsgBox(winner === "Tie" ? "It's a tie!" : `${activePlayer.name} wins!`);
        } else {
            updateMsgBox(`${activePlayer.name}'s turn`);
        }
    };

    renderBoard();
    updateMsgBox(`${GameLogic.getActivePlayer().name}'s turn`);
})();