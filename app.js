console.log("Color Flipper Started...");

let colors = [
    "#ff8b2dff", "#2f1cd6ff", "#53629E", 
    "#78d442ff", "#c6dd33ff", "#658C58", 
    "#b91b1bff", "#d33a63ff", "#d810ebff", "#2d5c5cff", 
    "#22caaeff", "#ee7897ff"
];

let currentIndex = 0;

let box = document.querySelector("div");
let text = document.querySelector("p");
let btn = document.querySelector("button");

box.appendChild(btn);
box.appendChild(text);

document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";

box.style.textAlign = "center";

text.style.fontFamily = "Impact";
text.style.textDecoration = "underline";
text.style.lineHeight = "7";
text.style.letterSpacing = "5px";
text.innerText = "";

btn.style.padding = "10px 20px";
btn.style.borderRadius = "10px";
btn.style.fontSize = "30px";
btn.style.fontWeight = "bold";
btn.style.border = "2px solid black";
btn.style.background = "transparent";
btn.style.cursor = "pointer";


function clickBtn() {
    let color = colors[currentIndex];

    document.body.style.backgroundColor = color;
    text.innerHTML = `<span style="padding:6px 12px; background:#000; color:#fff; border-radius:6px;">${color}</span>`;


    currentIndex++;

    if (currentIndex >= colors.length) {
        currentIndex = 0;
        text.innerText = "";
    }
}
