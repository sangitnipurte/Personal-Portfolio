/*==========================================
            PORTFOLIO JAVASCRIPT
==========================================*/

// ==============================
// LOADER
// ==============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },500);

    }

});

// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.querySelector(".menu");
const menuList = document.getElementById("menuList");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        menuList.classList.toggle("active");

    });

}

// Close menu after clicking link

document.querySelectorAll("nav ul li a").forEach(link=>{

    link.addEventListener("click",()=>{

        if(menuList){

            menuList.classList.remove("active");

        }

    });

});

// ==============================
// TYPING EFFECT
// ==============================

const typing = document.getElementById("typing");

const words = [

    "Computer Engineering Student",

    "Full Stack Python Developer",

    "Web Developer",

    "Frontend Developer",

    "Backend Developer",

    "Data Science Enthusiast"

];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect(){

    if(!typing) return;

    let current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0,letterIndex);

        letterIndex++;

        if(letterIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }

    else{

        typing.textContent = current.substring(0,letterIndex);

        letterIndex--;

        if(letterIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,deleting ? 60 : 120);

}

typeEffect();

// ==============================
// ACTIVE NAVBAR
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// ==============================
// HEADER SHADOW
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

    }

    else{

        header.style.boxShadow = "none";

    }

});

// ==============================
// COUNTER
// ==============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 120;

            function update(){

                count += speed;

                if(count < target){

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(update);

                }

                else{

                    counter.innerText = target;

                }

            }

            update();

            counterObserver.unobserve(counter);

        }

    });

},{threshold:.5});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

// ==============================
// SCROLL TO TOP
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

if(topBtn){

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

// ==============================
// SCROLL REVEAL
// ==============================

const revealElements = document.querySelectorAll(

".about-card,.education-card,.skill-box,.project-card,.counter-box,.contact-container"

);

const revealObserver = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

revealElements.forEach(el=>{

el.classList.add("hidden");

revealObserver.observe(el);

});

// ==============================
// PARALLAX IMAGE
// ==============================

const heroImage = document.querySelector(".image-box");

window.addEventListener("mousemove",(e)=>{

if(!heroImage) return;

const x = (window.innerWidth/2 - e.pageX)/40;

const y = (window.innerHeight/2 - e.pageY)/40;

heroImage.style.transform =

`translate(${x}px,${y}px)`;

});

// ==============================
// BUTTON RIPPLE EFFECT
// ==============================

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

let circle = document.createElement("span");

circle.classList.add("ripple");

this.appendChild(circle);

let x = e.clientX - this.offsetLeft;

let y = e.clientY - this.offsetTop;

circle.style.left = x + "px";
circle.style.top = y + "px";

setTimeout(()=>{

circle.remove();

},600);

});

});

// ==============================
// YEAR
// ==============================

console.log("Portfolio Loaded Successfully!");