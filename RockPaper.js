let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");



const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIx=Math.floor(Math.random()*3);
    return options[randIx];
}

const drawGame=()=>{
    msg.innerText="game is draw.🤝";
    msg.style.backgroundColor="purple";
};

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You Won!🎉 Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText="You ";
        msg.innerText=`You lose!😢 ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};

const playGame=(userChoice)=>{
    console.log("user Choice =",userChoice);
    const compChoice=genCompChoice();
    console.log("Comp choice =",compChoice);

    if(userChoice===compChoice){
        drawGame();
    } //Draw game

    else{
        let userWin=true;
        if(userChoice==="rock"){
            // compchoice= scisssor/paper
            userWin=compChoice==="scissors"?true:false;
        }
        else if(userChoice==="paper"){
            //compchoice= scissors/rock
            userWin=compChoice==="rock"?true:false;
        }
        else{
            //computer choice= rock/ paper
            userWin=compChoice==="paper"?true:false;
        }
        showWinner(userWin,userChoice,compChoice);
    }

}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});
