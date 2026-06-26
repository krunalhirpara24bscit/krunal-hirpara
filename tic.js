let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newBtn = document.querySelector("#new");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let xScore = 0;
let oScore = 0;

let turnO = true;

const winPatterns =[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
            box.style.color = "white";
        }
        else{
            box.innerText = "X";
            turnO = true;
            box.style.color = "black";
        }
        box.disabled = true;

        checkWinner();
    });
}); 

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "#335C81";
    }
}


const showWinner = (winner) => {
    msg.innerText = `Congratulation!, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    if (winner === "X") {
        xScore++;
        document.querySelector("#x-score").innerText = xScore;
    }
    else {
        oScore++;
        document.querySelector("#o-score").innerText = oScore;
    }
}

const checkDraw = () => {
    let isDraw = true;

    for (let box of boxes) {
        if (box.innerText === "") {
            isDraw = false;
            break;
        }
    }

    if (isDraw) {
        msg.innerText = "Game Draw!";
        msgContainer.classList.remove("hide");
    }
};

const resetScore = () => {
    xScore = 0;
    oScore = 0;

    document.querySelector("#x-score").innerText = xScore;
    document.querySelector("#o-score").innerText = oScore;
};

const checkWinner = () => {
    let winnerFound = false;

    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {

            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                winnerFound = true;
                boxes[pattern[0]].style.backgroundColor = "green";
                boxes[pattern[1]].style.backgroundColor = "green";
                boxes[pattern[2]].style.backgroundColor = "green";

                showWinner(pos1Val);
            }
        }
    }

    if (!winnerFound) {
        checkDraw();
    }
};
newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", () => {
    resetGame();
    resetScore();
});
