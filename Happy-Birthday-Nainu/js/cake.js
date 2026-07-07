/*=====================================
        PREMIUM BIRTHDAY CAKE
======================================*/

const cake=document.getElementById("birthdayCake");
const lightBtn=document.getElementById("lightCandles");
const blowBtn=document.getElementById("blowCandles");

let candlesLit=false;

const cakeHTML=`

<div class="cake3d">

<div class="plate"></div>

<div class="layer layer-bottom"></div>

<div class="layer layer-middle"></div>

<div class="layer layer-top"></div>

<div class="icing"></div>

<div class="drips"></div>

<div class="candles">

<div class="candle"><div class="flame"></div></div>
<div class="candle"><div class="flame"></div></div>
<div class="candle"><div class="flame"></div></div>
<div class="candle"><div class="flame"></div></div>
<div class="candle"><div class="flame"></div></div>

</div>

</div>

`;

cake.innerHTML=cakeHTML;

const flames=document.querySelectorAll(".flame");

/*=====================================
LIGHT CANDLES
======================================*/

lightBtn.onclick=()=>{

candlesLit=true;

flames.forEach(f=>{

f.style.opacity="1";

f.classList.add("burn");

});

launchConfetti();

playPop();

};

/*=====================================
BLOW CANDLES
======================================*/

blowBtn.onclick=()=>{

if(!candlesLit) return;

candlesLit=false;

flames.forEach(f=>{

f.classList.remove("burn");

f.classList.add("smoke");

setTimeout(()=>{

f.style.opacity="0";

f.classList.remove("smoke");

},1200);

});

launchFireworks();

typeWish();

};

/*=====================================
TYPE MESSAGE
======================================*/

function typeWish(){

const message=document.createElement("div");

message.id="birthdayWish";

cake.appendChild(message);

const text=

"✨ Make a wish... May Mahadev bless Nainu with endless happiness, health, success and beautiful memories. Happy Birthday Princess ❤️";

let i=0;

function write(){

if(i<text.length){

message.innerHTML+=text.charAt(i);

i++;

setTimeout(write,40);

}

}

write();

}

/*=====================================
CONFETTI
======================================*/

function launchConfetti(){

for(let i=0;i<150;i++){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.background=

`hsl(${Math.random()*360},100%,60%)`;

c.style.animationDuration=

2+Math.random()*3+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},5000);

}

}

/*=====================================
FIREWORKS
======================================*/

function launchFireworks(){

for(let i=0;i<12;i++){

setTimeout(()=>{

burst();

},i*400);

}

}

function burst(){

for(let i=0;i<70;i++){

const p=document.createElement("div");

p.className="particle";

p.style.left=Math.random()*100+"vw";

p.style.top=Math.random()*100+"vh";

p.style.background=

`hsl(${Math.random()*360},100%,60%)`;

document.body.appendChild(p);

const angle=Math.random()*360;

const distance=100+Math.random()*250;

p.animate([

{

transform:"translate(0,0)",
opacity:1

},

{

transform:`translate(${Math.cos(angle)*distance}px,
${Math.sin(angle)*distance}px)`,

opacity:0

}

],{

duration:1500,

easing:"ease-out"

});

setTimeout(()=>{

p.remove();

},1500);

}

}

/*=====================================
POP SOUND
======================================*/

function playPop(){

const ctx=new(window.AudioContext||window.webkitAudioContext)();

const osc=ctx.createOscillator();

const gain=ctx.createGain();

osc.connect(gain);

gain.connect(ctx.destination);

osc.frequency.value=700;

gain.gain.value=.05;

osc.start();

osc.stop(ctx.currentTime+.08);

}