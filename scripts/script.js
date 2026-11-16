




console.log("Script loaded")







function randomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}











setInterval(() => {
    document.querySelector(".welcome").style.textShadow = `2px 3px 5px ${randomColor()}`;
}, 200);


   var logoswitch = false;
document.querySelector(".logo").addEventListener("click", () => {
 
    logoswitch = !logoswitch;
    if (logoswitch) {
        document.querySelector(".logo-text").style.display = "block";
       
    } 
     setTimeout(() => {
        logoswitch = false;
        document.querySelector(".logo-text").style.display = "none";
        }, 400);
   
}  
)



