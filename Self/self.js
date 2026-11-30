const heading = document.getElementById("head");
const message = document.getElementById("message");
const button = document.getElementById("btn");

button.addEventListener("click", function() {
  // Change text
  heading.textContent = "DOM is Working!";
  
  // Change style
  heading.style.color = "crimson";
  heading.style.backgroundColor = "#ffe6e6";
  
  // Change paragraph
  message.textContent = "You successfully manipulated the DOM!";
  message.style.fontSize = "18px";
});

const btn = document.querySelector("#submitBtn");

btn.addEventListener("click", function () {
  alert("Button was clicked!");
});

const card = document.querySelector(".product-card");



card.addEventListener("mouseover", () => {
  card.style.boxShadow = "0 8px 20px rgba(202, 37, 37, 0.2)";
});

card.addEventListener("mouseout", () => {
  card.style.boxShadow = "none";
});


let btn2=document.getElementById("btn2")
document.addEventListener("contextmenu", function (e) {
  e.preventDefault(); // stop the default right-click menu
  alert("Custom menu can be shown here");
});