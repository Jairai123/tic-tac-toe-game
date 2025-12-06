let reset= document.querySelector("#reset");
let boxs= document.querySelectorAll(".box");
let newgame=document.querySelector("#new");
let massage = document.querySelector(".massage");
let msg=document.querySelector("#msg");

reset.addEventListener("click", function(){
   
    boxs.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        massage.classList.add("hide");
    });
    turn0 = true; 
});
newgame.addEventListener("click", ()=>{
    boxs.forEach((boxs)=>{
        boxs.innerText="";
        boxs.disabled=false;
        massage.classList.add("hide");
        
    });
    turn0=true;
});



let turn0=true;

const winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]

]
boxs.forEach((box)=>{

    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="X";
            turn0=false;
        }
        else{
            box.innerText="O";
            turn0=true;
        }
        box.disabled=true;


        checkkwiner();

    });
});

const showwinner =(winner)=>{
    
msg.innerText = `congratulations winner is ${winner}`;
massage.classList.remove("hide");

};
const checkkwiner = () => {
    for (let pattern of winpatterns) {
        let pos1 = boxs[pattern[0]].innerText;
        let pos2 = boxs[pattern[1]].innerText;
        let pos3 = boxs[pattern[2]].innerText;
        if (pos1 != "" && pos1 === pos2 && pos2 === pos3) {
            if (pos1 == pos2 && pos2 == pos3) {
                showwinner(pos1);
            
                boxs.forEach((box) => {
                    box.disabled = true;
                });
            }
        }
    }
}