let main= document.getElementById("main");
console.log(main)


let c=document.getElementById("work")

main.addEventListener("submit",sub);

function sub(f){
    f.preventDefault();

    c.innerHTML= "form submitted"
}

let h=document.getElementById("hed");
h.addEventListener("hed",heading)