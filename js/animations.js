const animatedElements = document.querySelectorAll(

    ".about-card,.timeline-content,.stat-box,.project-coming,.contact-card,.profile-card"

);

const animationObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.animate([

                {
                    opacity:0,
                    transform:"translateY(80px) scale(.92)"
                },
                {
                    opacity:1,
                    transform:"translateY(0) scale(1)"
                }

            ],{

                duration:900,
                easing:"cubic-bezier(.22,.61,.36,1)",
                fill:"forwards"

            });

            animationObserver.unobserve(entry.target);

        }

    });

},{
    threshold:.15
});

animatedElements.forEach(el=>{

    animationObserver.observe(el);

});

document.querySelectorAll(".profile-ring").forEach((ring,index)=>{

    let rotation = 0;

    function animate(){

        rotation += (0.05 + index * 0.02);

        ring.style.transform = `rotate(${rotation}deg)`;

        requestAnimationFrame(animate);

    }

    animate();

});

document.addEventListener("mousemove",(e)=>{

    const x = (e.clientX / window.innerWidth - .5) * 20;
    const y = (e.clientY / window.innerHeight - .5) * 20;

    document.querySelectorAll(".floating-orb").forEach((orb,index)=>{

        orb.style.transform = `
            translate(
                ${x * (index + 1) * .3}px,
                ${y * (index + 1) * .3}px
            )
        `;

    });

});

document.querySelectorAll(".stat-box").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.animate([

            { transform:"translateY(0px)" },
            { transform:"translateY(-12px)" }

        ],{

            duration:250,
            fill:"forwards"

        });

    });

});