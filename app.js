// goal -> set variable scores to zero
let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
};

const drawGame = () => {
    console.log("game was draw.");
    msg.innerText = "Game was draw.. play again!";
};

const showwinner = (userWin, userChoice, compchoice) => {
    if (userWin) {
        userScore++;
        userscorepara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compchoice}`;
    } else {
        compScore++;
        compscorepara.innerText = compScore;
        msg.innerText = `You lose! ${compchoice} beats your ${userChoice}`;
    }
};

const playgame = (userChoice) => {
    console.log("userchoice=", userChoice);
    const compchoice = gencompchoice();
    console.log("compchoice=", compchoice);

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
        console.log("choice was clicked", userChoice);
        playgame(userChoice);
    });
});