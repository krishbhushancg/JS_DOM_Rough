let a =document.getElementsByClassName("para")

console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a)

let b=document.getElementsByTagName("p")
console.log(b)

let c=document.querySelector(".para")
console.log(c)

let d=document.querySelectorAll(".para")
console.log(d)

let bg=document.getElementsByTagName("body")[0];
console.log(bg)

let e=document.getElementById("test")
console.log(e)

let f=document.getElementById("check")
console.log(f)

let g=document.getElementById("head")
console.log(g)

f.addEventListener("click",change);

function change(){
    g.innerHTML="welcome to DOM class"
    g.style.backgroundColor="red"
    g.style.color="aqua"
    g.style.fontFamily="cursive"
    bg.style.backgroundColor="yellow"
    g.style.fontSize="50px"
}



 let z = document.getElementById("sample");

        console.log(z);

        z.addEventListener("mouseover", function() {
            z.innerHTML = "Mouse Over!";
            z.style.color = "red";
        });

        z.addEventListener("mouseout", function() {
            z.innerHTML = "Mouse Out!";
            z.style.color = "blue";
        });


let y = document.getElementById("sample1");

console.log(y);

y.addEventListener("mousedown", function() {
    y.innerHTML = "daba hua hai!";
    y.style.color = "pink";
    });

y.addEventListener("mouseup", function() {
    y.innerHTML = "chhod diya!";
    y.style.color = "green";
    });