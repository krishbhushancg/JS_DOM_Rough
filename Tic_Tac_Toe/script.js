let status=document.getElementById("status")
console.log(status)

let prev="O";

let dabba=document.getElementsByClassName("inbox")
console.log(dabba[0])
console.log(dabba)

for (let i=0; i<dabba.length;i++){
    dabba[i].addEventListener("click",change)

    function change(){

        if (dabba[i].innerHTML!=""){
            return
        }
        
        if (prev=="O"){
        dabba[i].innerHTML="X"
        prev="X"
        status.innerHTML="Status: O's Turn"
        dabba[i].removeEventListener("click",change)
        }
        else{
        dabba[i].innerHTML="O"
        prev="O"
        status.innerHTML="Status: X's Turn"
        dabba[i].removeEventListener("click",change)
        }
        checkWinner()
    }
}


let winCond = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let k=document.getElementById("result")
console.log(k)

function checkWinner(){ 
    for (let i=0; i<winCond.length; i++){
        let text=[]
        for (let j=0; j<3; j++){
            let ind=winCond[i][j]
            text[j]=dabba[ind].innerHTML
        }
        if (text[0] !== "" && 
            text[0] == text[1] && 
            text[1] == text[2]){

            k.innerHTML = "Result: "+text[0] + " wins!";

            
            return;
        }
    }
}



// let startx = document.getElementById("startx");
// let starty=document.getElementById("starty")

// startx.addEventListener("click",startX)
//     function startX(){
//             prev="O"
        
//     }


// startx.addEventListener("click",startY)
// function startY(){
//         prev="X"
// }



