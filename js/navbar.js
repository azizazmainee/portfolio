const navbar = document.querySelector(".navbar");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

let lastScroll = 0;

if(menuButton){

    menuButton.addEventListener("click",()=>{

        menuButton.classList.toggle("active");
        navLinks.classList.toggle("active");

    });

}

navItems.forEach(item=>{

    item.addEventListener("click",()=>{

        if(window.innerWidth <= 992){

            menuButton.classList.remove("active");
            navLinks.classList.remove("active");

        }

    });

});

window.addEventListener("scroll",()=>{

    const currentScroll = window.scrollY;

    if(currentScroll > 40){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

    if(currentScroll > lastScroll && currentScroll > 150){

        navbar.classList.add("hidden");

    }else{

        navbar.classList.remove("hidden");

    }

    lastScroll = currentScroll;

});

navItems.forEach(link=>{

    link.addEventListener("mousemove",(e)=>{

        const rect = link.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        link.style.transform = `
            translate(${x * .12}px,${y * .12}px)
        `;

    });

    link.addEventListener("mouseleave",()=>{

        link.style.transform = "";

    });

});

document.addEventListener("mousemove",(e)=>{

    if(!navbar) return;

    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    navbar.style.background = `
        radial-gradient(circle at ${x}% ${y}%,
        rgba(255,255,255,.12),
        rgba(8,12,26,.42) 45%)
    `;

});