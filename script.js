// =======================
// TYPING ANIMATION
// =======================

var typed = new Typed(".typing", {
    strings: [
        "Nishnath",
        "Full Stack Developer",
        "Web Developer",
        "Frontend Developer"
    ],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1500,
    loop: true
});

// =======================
// PARTICLES JS
// =======================

particlesJS("particles-js", {
    particles: {
        number: {
            value: 80
        },
        color: {
            value: "#00d4ff"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.5
        },
        size: {
            value: 3
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#00d4ff",
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },
            onclick: {
                enable: true,
                mode: "push"
            }
        }
    }
});

// =======================
// SCROLL REVEAL
// =======================

const observer = new IntersectionObserver(
(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},
{
threshold:0.2
}
);

document.querySelectorAll(
".section,.skill-card,.project-card,.glass-card"
).forEach(el => {

el.classList.add("fade-up");

observer.observe(el);

});

// =======================
// NAVBAR ACTIVE LINK
// =======================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop =
section.offsetTop - 150;

const sectionHeight =
section.clientHeight;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(
link.getAttribute("href")
=== "#" + current
){

link.classList.add("active");

}

});

});

// =======================
// SMOOTH SCROLL
// =======================

document.querySelectorAll(
'a[href^="#"]'
).forEach(anchor => {

anchor.addEventListener(
"click",
function(e){

e.preventDefault();

document.querySelector(
this.getAttribute("href")
).scrollIntoView({

behavior:"smooth"

});

});

});

// =======================
// COUNTER ANIMATION
// =======================

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

const counter =
entry.target;

const target =
+counter.getAttribute("data-target");

let count = 0;

const updateCounter = () => {

const increment =
target / 100;

if(count < target){

count += increment;

counter.innerText =
Math.ceil(count);

setTimeout(
updateCounter,
20
);

}else{

counter.innerText =
target;

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter => {

counterObserver.observe(counter);

});

// =======================
// PRELOADER
// =======================

window.addEventListener(
"load",
() => {

const loader =
document.querySelector(".loader");

if(loader){

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

},500);

}

});

// =======================
// NAVBAR BG ON SCROLL
// =======================

window.addEventListener(
"scroll",
() => {

const navbar =
document.querySelector(".glass-nav");

if(window.scrollY > 50){

navbar.style.background =
"rgba(15,23,42,.95)";

}else{

navbar.style.background =
"rgba(255,255,255,.05)";

}

});

// =======================
// SOCIAL ICON HOVER SOUND
// (Optional)
// =======================

document.querySelectorAll(
".social-icons a"
).forEach(icon => {

icon.addEventListener(
"mouseenter",
() => {

icon.style.transform =
"translateY(-10px) scale(1.2)";

});

icon.addEventListener(
"mouseleave",
() => {

icon.style.transform =
"translateY(0px) scale(1)";

});

});

// =======================
// PROJECT CARD TILT
// =======================

VanillaTilt.init(
document.querySelectorAll(".project-card"),
{
max:15,
speed:400,
glare:true,
"max-glare":0.3
}
);

console.log(
"Portfolio Loaded Successfully 🚀"
);