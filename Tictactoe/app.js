let boxes=document.querySelectorAll(".box");
let resbtn=document.querySelector("#reset-btn");
let heading=document.querySelector("h1");
let newgame=document.querySelector("#new-game");
let msg=document.querySelector("p");
let msgContainer=document.querySelector(".msg-container")
let turnO=true;

let btnClick=0;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO==true){
            box.classList.add("colorO");
            box.innerText="O";   
            turnO=false;
        }else{
            turnO=true;
            box.classList.add("colorX");
            box.innerText="X";
            
        }
        box.disabled=true;
        let iswin=checkWinner();
        btnClick++;
        // console.log(btnClick);
        if(btnClick==9 && !iswin){
            draw();
        }
    })
})


checkWinner=()=>{
    for(pattern of winPatterns){
        let pos1=boxes[pattern[0]];
        let pos2=boxes[pattern[1]];
        let pos3=boxes[pattern[2]];
        if(pos1.innerText!="" && pos2.innerText!="" && pos3.innerText!=""){
            if(pos1.innerText==pos2.innerText && pos2.innerText==pos3.innerText){
                
                
            disable();
            showWinner(pos1);
            return true;
            }
        }
        
    }
    return false;
}
resbtn.addEventListener("click",()=>{
    enable();
    msgContainer.classList.add("hide");
    btnClick=0;
})

newgame.addEventListener("click",()=>{
    turnO=true;
    enable();
    msgContainer.classList.add("hide");
    btnClick=0;
})

showWinner=(winner)=>{

    msg.innerText=`Winner is ${winner.innerText}`;
    msgContainer.classList.remove("hide");
}
disable=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
enable=()=>{

    for(box of boxes){
        box.disabled=false;
        box.innerText="";
        box.classList.remove("colorO","colorX");
        
    }

    
}

const draw=()=>{
    msg.innerText="Game is draw , Start New Game";
    msgContainer.classList.remove("hide");
}