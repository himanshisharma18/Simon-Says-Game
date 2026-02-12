let gameSeq = [];
let userSeq= [];

let started= false;
let level = 0;
let highScore = 0;
let h2 = document.querySelector("h2");
let color=["red","yellow","green","purple"];
document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game started");
        started= true;
        levelUp();
    }
});

    function gamebtn(btn){
        btn.classList.add("flash");
        setTimeout(function(){
            btn.classList.remove("flash");
        },250);
    }
    function userbtn(btn){
        btn.classList.add("userflash");
        setTimeout(function(){
            btn.classList.remove("userflash");
        },250);
    }

    function levelUp(){
      userSeq=[];
      level++;
      h2.innerText= `level ${level}`;
      //random btn
      let randIdx = Math.floor(Math.random()*4);
      let randColor = color[randIdx];
      let randBtn= document.querySelector(`.${randColor}`);
      gameSeq.push(randColor);
      console.log(gameSeq);
    //   console.log(`random color is:${randColor}`)
      gamebtn(randBtn);
    }

     function checAns(idx){
         if(userSeq[idx] === gameSeq[idx]){
         if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
         }
        }else{
               if(level > highScore){
                  highScore = level;
                }
             h2.innerHTML= `Game Over! Your score is <b> ${level}</b> <br>  Highest Score: <b>${highScore}</b> <br> Press any key to start the Game`;
             document.querySelector("body").style.backgroundColor= "red"
             setTimeout(function(){
                document.querySelector("body").style.backgroundColor= "White";
        },150)            

             reset();
        }
     }

    function btnpress(){
        let btn= this;
        // console.log(this);
        userbtn(btn);
        UserColor= btn.getAttribute("id");
        // console.log(UserColor);
        userSeq.push(UserColor);
        checAns(userSeq.length-1);
    }
    function reset(){
        started= false;
        gameSeq=[];
        userSeq=[];
        level=0;
    }
    let btns = document.querySelectorAll(".btn");
    for (btn of btns){
       btn.addEventListener("click",btnpress);
    }



