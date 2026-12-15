let a = document.getElementsByClassName("para")

console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a)

let b = document.getElementsByTagName("p")
console.log(b)

let c = document.querySelector(".para")
console.log(c)

let d = document.querySelectorAll(".para")
console.log(d)

let bg = document.getElementsByTagName("body")[0];
console.log(bg)

let e = document.getElementById("test")
console.log(e)

let f = document.getElementById("check")
console.log(f)

let g = document.getElementById("head")
console.log(g)

f.addEventListener("click", change);

function change() {
    g.innerHTML = "welcome to DOM class"
    g.style.backgroundColor = "red"
    g.style.color = "aqua"
    g.style.fontFamily = "cursive"
    bg.style.backgroundColor = "yellow"
    g.style.fontSize = "50px"
}



let z = document.getElementById("sample");

console.log(z);

z.addEventListener("mouseover", function () {
    z.innerHTML = "Mouse Over!";
    z.style.color = "red";
});

z.addEventListener("mouseout", function () {
    z.innerHTML = "Mouse Out!";
    z.style.color = "blue";
});


let y = document.getElementById("sample1");

console.log(y);

y.addEventListener("mousedown", function () {
    y.innerHTML = "daba hua hai!";
    y.style.color = "pink";
});

y.addEventListener("mouseup", function () {
    y.innerHTML = "chhod diya!";
    y.style.color = "green";
});


let n = document.getElementById("noon")

document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    alert("Custom menu can be shown here");
});


// const input = document.querySelector("#search");


// input.addEventListener("keydown", function (e) {
//   if (e.key === "Enter") {
//     n.innerHTML=input.value
//     console.log("Searching for:", input.value);
//     if (input.value.length>=5){
//     bg.style.backgroundColor="yellow"
//     }
//     else{
//         bg.style.backgroundColor="green"
//     }
//   }
// });


window.addEventListener
let inp = document.getElementById("inp");
inp.addEventListener("keydown", function (e) {
    if (e.key == "f") {
        document.body.style.backgroundColor = "blue"
    }
})


// let s=document.getElementById("new")

// let p=document.getElementById("header")

// s.addEventListener("click",function(){
//     p.style.color="blue"
//     p.style.fontSize="20px"
//     p.style.backgroundColor="red"
// })


// Q4
let input = document.getElementById("input");
let count1 = document.getElementById("count");

input.addEventListener("input", function () {

    let len = input.value.length;

    count1.innerHTML = "Characters: " + len;

    if (len > 40) {
        count1.style.color = "red";
    }
    else {
        count1.style.color = "black";
    }

});


//q5
let form1 = document.getElementById("myForm");
let name1 = document.getElementById("name");
let msg = document.getElementById("message");

form1.addEventListener("submit", function (e) {

    e.preventDefault();

    msg.innerHTML = "Thank you, " + name1.value + "!";

    name1.value = "";

});


//q6
let box1 = document.getElementById("box");

document.addEventListener("keydown", function (event) {

    if (event.key == " ") {

        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);

        box1.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
        // box.style.backgroundColor="rgb("+r+","+g+","+b+")"
    }

});


//q7

let count = document.getElementById("counter");

let num = 0;

document.getElementById("inc").addEventListener("click", function () {
    num += 1;
    update();
});

document.getElementById("dec").addEventListener("click", function () {
    num -= 1;
    update();
});

document.getElementById("reset").addEventListener("click", function () {
    num = 0;
    update();
});

function update() {

    count.innerHTML = num;

    if (num > 0) {
        count.style.color = "green";
    }
    else if (num < 0) {
        count.style.color = "red";
    }
    else {
        count.style.color = "black";
    }

}


//q8

let btn1 = document.getElementById("btn1");

let flag = 0;

btn1.addEventListener("click", function () {

    if (flag == 0) {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        btn1.innerHTML = "Light Mode";

        flag = 1;

    }
    else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        btn1.innerHTML = "Dark Mode";

        flag = 0;

    }

});



//q9
let quotes = [
    {text: "Believe in yourself.",author: "kamlesh"},
    {text: "Never give up.",author: "Winston Churchill"},
    {text: "Dream big and work hard.",author: "raman"},
    {text: "Practice makes perfect.",author: "helen keller"}
];

let q = document.getElementById("quote");
let a1 = document.getElementById("author");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {

    let x = Math.floor(Math.random() * quotes.length);

    q.innerHTML = quotes[x].text;
    a1.innerHTML = quotes[x].author;

});


//q10
let task = document.getElementById("task");
let add = document.getElementById("add");
let list = document.getElementById("list");

add.addEventListener("click", function() {

    if (task.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = task.value + " ";

    let del = document.createElement("button");

    del.innerHTML = "Delete";

    del.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(del);

    list.appendChild(li);

    task.value = "";

});

let form = document.getElementById("myForm");
        let name = document.getElementById("name");
        let email = document.getElementById("email");
        let course = document.getElementById("course");
        let output1 = document.getElementById("output");

        function showMessage(message, color) {

            let p = document.createElement("p");

            p.innerHTML = message;
            p.className = color;

            output1.appendChild(p);

        }

        // INPUT
        name.addEventListener("input", function() {
            showMessage("Input Event: " + name.value, "typing");
        });

        // CHANGE
        course.addEventListener("change", function() {
            showMessage("Change Event: " + course.value, "changed");
        });

        // FOCUS
        email.addEventListener("focus", function() {
            showMessage("Focus Event: Email selected", "focused");
        });

        // BLUR
        email.addEventListener("blur", function() {
            showMessage("Blur Event: Email lost focus", "blurred");
        });

        // SUBMIT
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            showMessage("Submit Event: Form submitted!", "submitted");
        });

        // RESET
        form.addEventListener("reset", function() {
            showMessage("Reset Event: Form reset!", "reset");
        });



 let box = document.getElementById("box");
        let output = document.getElementById("output");

        // 1. ADD
        document.getElementById("add").addEventListener("click", function() {
            box.classList.add("red");
            output.innerHTML = "Red class added!";
        });

        // 2. REMOVE
        document.getElementById("remove").addEventListener("click", function() {
            box.classList.remove("red");
            output.innerHTML = "Red class removed!";
        });

        // 3. TOGGLE
        document.getElementById("toggle").addEventListener("click", function() {
            box.classList.toggle("big");
            output.innerHTML = "Big class toggled!";
        });

        // 4. CONTAINS
        document.getElementById("check").addEventListener("click", function() {
            let result = box.classList.contains("red");
            output.innerHTML = "Does box contain red? " + result;
        });

        // 5. REPLACE
        document.getElementById("replace").addEventListener("click", function() {
            box.classList.replace("red", "blue");
            output.innerHTML = "Red class replaced with blue!";
        });

        let btn33=document.querySelector(".nayab")
    btn33.addEventListener("click",function(){
    btn33.classList.toggle("new")
})



const table = document.createElement('table');
table.style.border = '1px solid black';
table.border = '1';
const tr = document.createElement('tr');
const th = document.createElement('th');
th.textContent = 'Subject';
const th2 = document.createElement('th');
th2.textContent = 'Grade';
tr.appendChild(th);
tr.appendChild(th2);
table.appendChild(tr);
document.body.appendChild(table);

table.classList.add('table');
table.style.width = '50%';

btn.addEventListener('click', () => {
    btn.classList.toggle('table');
    table.style.backgroundColor = btn.classList.contains('table') ? 'lightblue' : 'lightyellow';
});



