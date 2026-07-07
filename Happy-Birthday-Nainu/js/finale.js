/*==========================================
        GRAND FINALE
==========================================*/

const finalButton=document.getElementById("finalSurprise");

finalButton.addEventListener("click",startFinale);

function startFinale(){

document.body.style.overflow="hidden";

const finale=document.createElement("div");

finale.id="grandFinale";

finale.innerHTML=`

<div id="finalOverlay">

<h3>✨ A Special Message ✨</h3>

<h1>Happy Birthday</h1>

<h2>Nainu ❤️</h2>

<p>

You are my greatest blessing.

My happiness.

My little daughter.

My princess.

My forever smile.

</p>

<div id="dua">

🤲

May Allah always protect you,

bless you,

guide you,

and keep you smiling forever.

Ameen.

</div>

<h2 id="signature">

❤️ Forever Your Brother Ayush ❤️

</h2>

</div>

`;

document.body.appendChild(finale);

balloons();

petals();

stars();

showFireworks();

}

/*=============================
BALLOONS
=============================*/

function balloons(){

for(let i=0;i<60;i++){

const b=document.createElement("div");

b.className="balloon";

b.innerHTML=["🎈","🎈","🎈"][Math.floor(Math.random()*3)];

b.style.left=Math.random()*100+"vw";

b.style.animationDuration=(8+Math.random()*6)+"s";

document.body.appendChild(b);

}

}

/*=============================
FLOWERS
=============================*/

function petals(){

setInterval(()=>{

const p=document.createElement("div");

p.className="petalFinal";

p.innerHTML=["🌸","🌹","💖"][Math.floor(Math.random()*3)];

p.style.left=Math.random()*100+"vw";

p.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(p);

setTimeout(()=>{

p.remove();

},9000);

},120);

}

/*=============================
STARS
=============================*/

function stars(){

for(let i=0;i<200;i++){

const s=document.createElement("div");

s.className="endingStar";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

document.body.appendChild(s);

}

}

/*=============================
FIREWORKS
=============================*/

function showFireworks(){

if(typeof grandFireworks==="function"){

for(let i=0;i<20;i++){

setTimeout(()=>{

grandFireworks();

},i*600);

}

}

}

/*=============================
MESSAGE GLOW
=============================*/

setInterval(()=>{

const sign=document.getElementById("signature");

if(sign){

sign.style.textShadow=

`0 0 ${20+Math.random()*30}px hotpink`;

}

},700);