/* ==========================================
        CINEMATIC INTRO
==========================================*/

const loader = document.getElementById("loader");
const hero = document.querySelector(".hero-content");
const music = document.getElementById("bgMusic");

hero.style.opacity = "0";
hero.style.transform = "translateY(80px)";

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        hero.style.transition = "2s";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0px)";

        music.volume = 0.2;

        music.play().catch(()=>{});

    },4000);

});

/* ==========================================
      TYPING EFFECT
==========================================*/

const title = "A Magical Birthday Journey";

let index = 0;

const subtitle = document.querySelector(".subtitle");

subtitle.innerHTML="";

function typeText(){

if(index < title.length){

subtitle.innerHTML += title.charAt(index);

index++;

setTimeout(typeText,90);

}

}

setTimeout(typeText,4500);

/* ==========================================
      HERO ANIMATION
==========================================*/

setInterval(()=>{

document.getElementById("mainTitle").style.transform=

`scale(${1+Math.random()*0.03})`;

},700);

/* ==========================================
      AUTO SCROLL HINT
==========================================*/

setTimeout(()=>{

document.querySelector(".scroll-down").style.opacity="1";

},7000);

/* ==========================================
      RANDOM QUOTES
==========================================*/

const quotes=[

"Every birthday is a new beginning ❤️",

"You are our greatest blessing 🌸",

"May Mahadev always protect you 🤲",

"Smile... today is your day ✨",

"You deserve all the happiness ❤️"

];

const h3=document.querySelector(".hero-content h3");

setInterval(()=>{

const random=Math.floor(Math.random()*quotes.length);

h3.innerHTML=quotes[random];

},6000);