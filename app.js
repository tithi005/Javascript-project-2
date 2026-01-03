let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset-btn");

const gencompchoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randidx = Math.floor(Math.random() * 3);
  return options[randidx];
};

const updateMessage = (text, type) => {
  msg.innerText = text;
  msg.classList.remove("win", "lose", "draw"); 
  msg.classList.add(type); 
};

const drawGame = () => {
  updateMessage("Game was draw.. play again!", "draw");
};

const showwinner = (userWin, userChoice, compchoice) => {
  if (userWin) {
    userScore++;
    userscorepara.innerText = userScore;
    updateMessage(`You win! Your ${userChoice} beats ${compchoice}`, "win");
  } else {
    compScore++;
    compscorepara.innerText = compScore;
    updateMessage(`You lose! ${compchoice} beats your ${userChoice}`, "lose");
  }
};

const playgame = (userChoice) => {
  const compchoice = gencompchoice();

  if (userChoice === compchoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compchoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compchoice === "scissor" ? false : true;
    } else {
      userWin = compchoice === "rock" ? false : true;
    }
    showwinner(userWin, userChoice, compchoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playgame(userChoice);
  });
});

resetBtn.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  userscorepara.innerText = userScore;
  compscorepara.innerText = compScore;
  updateMessage("Game reset! Start playing again.", "draw");
});
