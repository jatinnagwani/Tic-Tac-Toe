let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let count = 0;
let turnO = true;
let scoreX = 0;
let scoreO = 0;

const winPatterns = [
  [0,1,2],[0,3,6],[0,4,8],[1,4,7],
  [2,5,8],[2,4,6],[3,4,5],[6,7,8],
];

const updateTurnIndicator = () => {
  document.querySelector("#turn-indicator").innerText = 
    turnO ? "Player O's Turn" : "Player X's Turn";
};

const updateScore = () => {
  document.querySelector("#score-x").innerText = scoreX;
  document.querySelector("#score-o").innerText = scoreO;
};

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
  boxes.forEach(box => box.classList.remove("win-box"));
  updateTurnIndicator();
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    updateTurnIndicator();

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      msg.innerText = "GAME WAS A DRAW! 🤝";
      msgContainer.classList.remove("hide");
      disableBoxes();
    }
  });
});

const disableBoxes = () => {
  for (let box of boxes) box.disabled = true;
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner, winningPattern) => {
  msg.innerText = `🎉 WINNER IS ${winner}!`;
  msgContainer.classList.remove("hide");
  disableBoxes();

  // highlight winning cells
  winningPattern.forEach(idx => boxes[idx].classList.add("win-box"));

  if (winner === "X") { scoreX++; } else { scoreO++; }
  updateScore();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val, pattern);
        return true;
      }
    }
  }
  return false;
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
updateTurnIndicator();
updateScore();