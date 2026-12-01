
// let b = document.getElementsByClassName("cont");
// console.log(b[0])


// let container = document.querySelector(".container");
// let newHeading = document.createElement("h2");
// newHeading.textContent = "I am new!";

// container.appendChild(newHeading);


// let c=document.createElement("p");

// console.log(c)
// c.textContent="lhddfjjidfjnjdfdjjddkjbkj d knkindfbvdfbvhjd bvj sjvbdjbsdj vjhdxvjd jdv jd xjdb xj dmzx ,z vzj df dv "


// let b=document.getElementsByClassName("container")

// b[0].append(a,c)


// let d=document.createElement("new");
// console.log(d)
// d.textContent="hello this is the latest change"

// let e=document.getElementsByClassName("cont2")

// e[0].prepend(d)




// const card = document.createElement("div");
// card.classList.add("card");

// const title = document.createElement("h3");
// title.textContent = "Product Name";

// const price = document.createElement("p");
// price.textContent = "₹999";

// const btn = document.createElement("button");
// btn.textContent = "Add to Cart";

// card.append(title, price, btn);           // add multiple at once
// document.body.append(card);



let a=document.getElementById("newcont")

let para=document.createElement("p")
para.textContent="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque alias reprehenderit iure voluptatem repudiandae illo, quo cum rerum necessitatibus ex."

let head=document.getElementById("head")
head.replaceWith(para)

para.classList.add("para")

const here = document.querySelector(".para");

here.addEventListener("click", function () {
    para.classList.remove("para");
});


