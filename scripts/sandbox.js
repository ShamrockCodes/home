const keys = {};

document.addEventListener("keydown", (event) => {
    keys[event.key] = true;
    console.log(event.key)
    if (keys["Control"] && keys["Enter"]) {
        console.log("Running code...");
        runCode();










    }
});

document.addEventListener("keyup", (event) => {
    keys[event.key] = false;
});

function runCode() {
     
    let html=document.getElementById("html-code-input").value;
    document.querySelector(".html-output").innerHTML=html;

    let js=document.getElementById("js-code-input").value;
    document.getElementById("js-output").innerHTML=js

    let css=document.getElementById("css-code-input").value
    document.getElementById("css-output").innerHTML=css
}

