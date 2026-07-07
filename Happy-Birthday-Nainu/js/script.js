/* ==========================================
      HAPPY BIRTHDAY NAINU
==========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        },1000);

    },4000);

});

/* ==========================================
      START JOURNEY BUTTON
==========================================*/

const startBtn = document.getElementById("startJourney");

startBtn.addEventListener("click",()=>{

document.getElementById("timeline").scrollIntoView({

behavior:"smooth"

});

fireworks();

});

/* ==========================================
      CURSOR GLOW
==========================================*/

const cursor = document.getElementById("cursor-glow");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

});

/* ==========================================
      FLOATING HEARTS
==========================================*/

function createHeart(){

const heart=document.createElement("div");

heart.className="floating-heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*35)+"px";

heart.style.animationDuration=(5+Math.random()*6)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

}

setInterval(createHeart,600);

/* ==========================================
      SHOOTING STAR
==========================================*/

function shootingStar(){

const star=document.createElement("div");

star.className="shooting-star";

star.style.top=Math.random()*40+"vh";

star.style.left=(80+Math.random()*20)+"vw";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},2500);

}

setInterval(shootingStar,3500);

/* ==========================================
      BUTTERFLIES
==========================================*/

function butterfly(){

const b=document.createElement("div");

b.className="butterfly";

b.innerHTML="🦋";

b.style.top=Math.random()*100+"vh";

b.style.left="-80px";

b.style.fontSize=(20+Math.random()*20)+"px";

b.style.animationDuration=(12+Math.random()*8)+"s";

document.body.appendChild(b);

setTimeout(()=>{

b.remove();

},20000);

}

setInterval(butterfly,5000);

/* ==========================================
      LOVE REASONS
==========================================*/

const reasons=[

"Because your smile lights up every room.",
"Because you make life beautiful.",
"Because your happiness means everything to me.",
"Because Mahadev blessed our family with you.",
"Because you are kind.",
"Because you are caring.",
"Because you are brave.",
"Because you never stop smiling.",
"Because you always make us proud.",
"Because you will always be my little princess."

];

const love=document.getElementById("loveReasons");

for(let i=0;i<100;i++){

const card=document.createElement("div");

card.className="reasonCard";

card.innerHTML=

`<h3>❤️ ${i+1}</h3>
<p>${reasons[i%reasons.length]}</p>`;

love.appendChild(card);

}

/* ==========================================
      GIFT BOXES
==========================================*/

const gifts=document.querySelectorAll(".gift");

const messages=[

"💌 A letter full of love.",
"📸 Beautiful memories.",
"🌹 May every dream come true.",
"🌙 May Mahadev always protect you.",
"❤️ I Love You Forever."

];

gifts.forEach((gift,index)=>{

gift.addEventListener("click",()=>{

gift.innerHTML="🎉";

gift.style.transform="scale(1.3)";

alert(messages[index]);

fireworks();

});

});

/* ==========================================
      CAKE
==========================================*/

const light=document.getElementById("lightCandles");

const blow=document.getElementById("blowCandles");

const cake=document.getElementById("birthdayCake");

light.onclick=()=>{

cake.innerHTML="🎂🕯🕯🕯";

};

blow.onclick=()=>{

cake.innerHTML="🎂";

fireworks();

};

/* ==========================================
      FIREWORKS
==========================================*/

function fireworks(){

for(let i=0;i<30;i++){

const f=document.createElement("div");

f.className="firework";

f.style.left=Math.random()*100+"vw";

f.style.top=Math.random()*100+"vh";

f.style.background=

`hsl(${Math.random()*360},100%,60%)`;

document.body.appendChild(f);

setTimeout(()=>{

f.remove();

},1000);

}

}

/* ==========================================
      FINAL SURPRISE
==========================================*/

document
.getElementById("finalSurprise")
.addEventListener("click",()=>{

for(let i=0;i<10;i++){

setTimeout(fireworks,i*400);

}

document.body.style.background=

"linear-gradient(135deg,#ff4fa3,#7b2ff7,#1e3cff)";

setTimeout(()=>{

alert(

"❤️ Happy Birthday Nainu ❤️\n\nYou'll always be my little princess.\n\nWith Infinite Love,\nYour Ashu ❤️"

);

},4500);

});

/* ==========================================
      MOON SURPRISE
==========================================*/

document.querySelector(".moon")
.addEventListener("click",()=>{

alert(

"🌙\n\nMay Mahadev bless you with happiness,\nhealth,\nsuccess,\nand endless smiles.\n ❤️"

);

});

/* ==========================================
      RANDOM TWINKLE
==========================================*/

setInterval(()=>{

document.querySelector(".moon").style.filter=

`brightness(${1+Math.random()})`;

},800);