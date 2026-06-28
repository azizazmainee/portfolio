const cursor = document.getElementById("custom-cursor");
const blur = document.getElementById("cursor-blur");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let cursorX = mouseX;
let cursorY = mouseY;

let blurX = mouseX;
let blurY = mouseY;

document.addEventListener("mousemove",(e)=>{

    mouseX = e.clientX;
    mouseY = e.clientY;

});

function animateCursor(){

    cursorX += (mouseX - cursorX) * 0.35;
    cursorY += (mouseY - cursorY) * 0.35;

    blurX += (mouseX - blurX) * 0.12;
    blurY += (mouseY - blurY) * 0.12;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    blur.style.left = blurX + "px";
    blur.style.top = blurY + "px";

    requestAnimationFrame(animateCursor);

}

animateCursor();

const hoverTargets = document.querySelectorAll(

    "a,button,.card,.about-card,.timeline-content,.profile-card,.stat-box,.contact-card"

);

hoverTargets.forEach(target=>{

    target.addEventListener("mouseenter",()=>{

        cursor.style.width = "42px";
        cursor.style.height = "42px";

        cursor.style.background = "rgba(126,249,255,.35)";
        cursor.style.border = "2px solid white";

        blur.style.transform =
            "translate(-50%,-50%) scale(1.4)";

    });

    target.addEventListener("mouseleave",()=>{

        cursor.style.width = "18px";
        cursor.style.height = "18px";

        cursor.style.background = "";
        cursor.style.border = "none";

        blur.style.transform =
            "translate(-50%,-50%) scale(1)";

    });

});

document.addEventListener("mousedown",()=>{

    cursor.style.transform =
        "translate(-50%,-50%) scale(.7)";

});

document.addEventListener("mouseup",()=>{

    cursor.style.transform =
        "translate(-50%,-50%) scale(1)";

});

document.addEventListener("mouseleave",()=>{

    cursor.style.opacity = "0";
    blur.style.opacity = "0";

});

document.addEventListener("mouseenter",()=>{

    cursor.style.opacity = "1";
    blur.style.opacity = "1";

});