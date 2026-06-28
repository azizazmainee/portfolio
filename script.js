window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",(e)=>{

        const target = document.querySelector(

            link.getAttribute("href")

        );

        if(!target) return;

        e.preventDefault();

        window.scrollTo({

            top:target.offsetTop - 80,

            behavior:"smooth"

        });

    });

});

const topButton = document.getElementById("backToTop");

if(topButton){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 500){

            topButton.classList.add("show");

        }else{

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

const year = document.getElementById("year");

if(year){

    year.textContent = new Date().getFullYear();

}

document.querySelectorAll("img").forEach(img=>{

    img.draggable = false;

});

window.addEventListener("blur",()=>{

    document.body.classList.add("paused");

});

window.addEventListener("focus",()=>{

    document.body.classList.remove("paused");

});
