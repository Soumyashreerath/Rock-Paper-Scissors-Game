let userScore=0;
let compScore=0;


const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#com-score");


const genCompchoice=()=>{
  const options=["rock","paper","scissors"];
  const randIdx=Math.floor(Math.random()*3);
  return options[randIdx];
}

const drawGame=()=>{
  
  msg.innerText="Game was Draw. play again.";
  msg.style.backgroundColor="rgb(8, 15, 46)";
}

  const showWinner=(userwin,userchoice,compChoice)=>{
    if(userwin){
      userScore++;
      userscorepara.innerText=userScore;
      
      msg.innerText=`you win! your ${userchoice} beats ${compChoice}`;
      msg.style.backgroundColor="green";
    }else{
      compScore++;
      compscorepara.innerText=compScore;
      
      msg.innerText=`you lost! ${compChoice} beats  your ${userchoice}`;
      msg.style.backgroundColor="red";
    }
  }
const playGame=(userchoice)=>{

  const compChoice=genCompchoice();
  
  if(userchoice===compChoice){
        drawGame();
  }else{
    let userwin=true;
    if(userchoice==="rock"){
      userwin=compChoice==="paper"?false:true;
    }else if(userchoice==="paper"){
      userwin=compChoice==="scissors"?false:true;

    }else{
      userwin=compChoice==="rock"?false:true;
    }
    showWinner(userwin,userchoice,compChoice);
  }
};

choices.forEach((choice)=>{
       choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
         playGame(userchoice);
       });
});   
