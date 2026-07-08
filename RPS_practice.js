let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg1");
const userScoreMsg = document.querySelector("#user-score");
const compScoreMsg = document.querySelector("#comp-score");

const getCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const rdmIdx = Math.floor(Math.random()*3);
    return options[rdmIdx];
}

const game = (userId) => {
    console.log("User's choice is", userId);
    let compChoice = getCompChoice();
    console.log("Computer's choice is", compChoice);
    
    let userWin = true;
    if (userId === compChoice){
        console.log("Game is a draw");
        msg.innerText = "Game is draw. Play again.";
        msg.style.backgroundColor = "grey";
        return;
    }
    else if (userId === "rock"){
        if (compChoice === "paper"){
            userWin = false;
        }
        else{
            userWin = true;
        }
    }
    else if (userId === "paper"){
        if (compChoice === "scissor"){
            userWin = false;
        }
        else{
            userWin = true;
        }
    }
    else if (userId === "scissor"){
        if (compChoice === "rock"){
            userWin = false;
        }
        else{
            userWin = true;
        }
    }
    if (userWin === true){
        userscore++;
        userScoreMsg.innerText = userscore;
        console.log("You win");
        msg.innerText = "Congrats!! You win.";
        msg.style.backgroundColor = "green";
    }
    else{
        console.log("You lost")
        compscore++;
        compScoreMsg.innerText = compscore;
        msg.innerText = "Oops!! You lost.";
        msg.style.backgroundColor = "red";
    }
}

choices.forEach((choice) =>{
    choice.addEventListener("click", () =>{
        const userId = choice.getAttribute("id");
        game(userId);
    })
})