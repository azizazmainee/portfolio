const body = document.body;

const nebula = document.createElement("div");
nebula.className = "nebula";
body.appendChild(nebula);

const noise = document.createElement("div");
noise.className = "noise";
body.appendChild(noise);

const mouseLight = document.createElement("div");
mouseLight.className = "mouse-light";
body.appendChild(mouseLight);

let mx = window.innerWidth / 2;
let my = window.innerHeight / 2;

let lx = mx;
let ly = my;

document.addEventListener("mousemove",(e)=>{

    mx = e.clientX;
    my = e.clientY;

});

function animateLight(){

    lx += (mx - lx) * 0.08;
    ly += (my - ly) * 0.08;

    mouseLight.style.left = lx + "px";
    mouseLight.style.top = ly + "px";

    requestAnimationFrame(animateLight);

}

animateLight();

function createShootingStar(){

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.top = Math.random() * window.innerHeight * 0.6 + "px";
    star.style.left = window.innerWidth + 300 + "px";

    star.style.animation =
        `shootingStar ${1.8 + Math.random()}s linear forwards`;

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },3500);

}

setInterval(createShootingStar,2500);

document.addEventListener("mousemove",(e)=>{

    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;

    nebula.style.transform =
        `translate(${x}px,${y}px)`;

});

let hue = 0;

function ambient(){

    hue += 0.05;

    mouseLight.style.filter =
        `blur(70px) hue-rotate(${hue}deg)`;

    requestAnimationFrame(ambient);

}

ambient();