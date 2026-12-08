
let boxes = document.querySelectorAll(".inbox");
let status = document.querySelector("#status");

let turn = "X";
let gameOver = false;

let win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

status.innerText = "Turn: X";

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (box.innerText !== "" || gameOver) {
            return;
        }

        box.innerText = turn;
        

        if (checkWinner()) {
            status.innerText = turn + " Wins!";
            gameOver = true;
            return;
        }

        if (checkDraw()) {
            status.innerText = "Match Draw!";
            gameOver = true;
            return;
        }

        if (turn === "X") {
            turn = "O";
        } else {
            turn = "X";
        }

        status.innerText = "Turn: " + turn;
    });
});

function checkWinner() {

    for (let pattern of win) {

        let a = boxes[pattern[0]].innerText;
        let b = boxes[pattern[1]].innerText;
        let c = boxes[pattern[2]].innerText;

        if (a !== "" && a === b && b === c) {
            return true;
        }
    }

    return false;
}

function checkDraw() {

    for (let box of boxes) {
        if (box.innerText === "") {
            return false;
        }
    }

    return true;
}
