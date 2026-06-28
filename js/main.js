document.addEventListener("DOMContentLoaded", () => {

    const loadingScreen = document.getElementById("loading-screen");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loadingScreen.style.opacity = "0";
            loadingScreen.style.pointerEvents = "none";

            setTimeout(() => {

                loadingScreen.remove();

            }, 700);

        }, 1200);

    });

    const revealElements = document.querySelectorAll(
        ".reveal,.reveal-left,.reveal-right,.reveal-scale,.stagger"
    );

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add("active");

            }

        });

    },{

        threshold:.15

    });

    revealElements.forEach(el => {

        revealObserver.observe(el);

    });

   
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll",()=>{

        let current = "";

        sections.forEach(section=>{

            const top = section.offsetTop - 140;

            if(window.scrollY >= top){

                current = section.id;

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#" + current){

                link.classList.add("active");

            }

        });

    });

    document.querySelectorAll(".primary-btn,.secondary-btn").forEach(btn=>{

        btn.addEventListener("mousemove",(e)=>{

            const rect = btn.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            btn.style.setProperty("--mx",x+"px");
            btn.style.setProperty("--my",y+"px");

        });

    });

    const stats = document.querySelectorAll(".stat-box h2");

    stats.forEach(stat=>{

        if(!isNaN(parseFloat(stat.textContent))){

            stat.dataset.value = stat.textContent;

        }

    });

});

const tiltCards = document.querySelectorAll(
    ".about-card,.profile-card,.stat-box,.timeline-content,.project-coming,.contact-card"
);

tiltCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - .5) * 14;
        const rotateX = ((y / rect.height) - .5) * -14;

        card.style.transform = `
            perspective(1200px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "";

    });

});

const hero = document.querySelector(".hero-section");

window.addEventListener("mousemove",(e)=>{

    if(!hero) return;

    const x = (e.clientX / window.innerWidth - .5) * 18;
    const y = (e.clientY / window.innerHeight - .5) * 18;

    hero.style.transform = `
        translate3d(${x}px,${y}px,0)
    `;

});


window.addEventListener("scroll",()=>{

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollTop / docHeight;

    document.documentElement.style.setProperty(
        "--scroll-progress",
        progress
    );

});

document.querySelectorAll(".float").forEach((el,index)=>{

    el.style.animationDelay = `${index * .35}s`;

});
