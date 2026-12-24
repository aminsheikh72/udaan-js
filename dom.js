// let h = document.getElementById("heading")
// let h = document.getElementsByTagName("h1")
// console.log(h[1]);

// h.innerText = "Hello world"
// h.style.color = "Red"
// let h = document.getElementsByClassName("heading")
// h[0].innerText = "I am heading 1"
// for(let i=0 ; i< h.length;i++){
//     h[i].style.color = "Red"
//     h[i].style.backgroundColor = "Black"
// }
// console.log(h);

// let h = document.querySelector(".para")
// let h = document.querySelector("#title")

// h.innerHTML= `<button>I am title</button>`
// h.forEach((a)=>{
//     a.style.color = "Blue"
// })
// // console.log(h);

let btn = document.querySelector("button")
let container = document.querySelector(".container")


let isColorChange = false
let createBox = (e) => {
    let box = document.createElement("div")
    box.classList.add("box")
    let img = document.createElement("img")
    img.setAttribute("src","photo-1797167730175-8b8953ec4aa8.avif")
    box.appendChild(img)    
    container.appendChild(box)
    

}

btn.addEventListener("click", createBox)