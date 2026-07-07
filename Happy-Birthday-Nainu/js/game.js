/*==========================================
        HEART CATCH GAME
==========================================*/

const gameSection=document.createElement("section");

gameSection.id="heartGame";

gameSection.innerHTML=`

<h2>❤️ Catch My Love ❤️</h2>

<p>Catch 30 Hearts in 30 Seconds</p>

<div id="scoreBoard">

Score :
<span id="score">0</span>

&nbsp;&nbsp;|&nbsp;&nbsp;

Time :
<span id="timer">30</span>

</div>

<div id="gameArea"></div>

<button id="startGame">

Start Game 🎮

</button>

`;

document.body.insertBefore(
gameSection,
document.getElementById("ending")
);

const gameArea=document.getElementById("gameArea");

let score=0;
let time=30;
let playing=false;
let interval;

document.getElementById("startGame").onclick=()=>{

if(playing) return;

playing=true;

score=0;
time=30;

document.getElementById("score").innerHTML=0;
document.getElementById("timer").innerHTML=30;

interval=setInterval(timerTick,1000);

spawnHeart();

};

function timerTick(){

time--;

document.getElementById("timer").innerHTML=time;

if(time<=0){

clearInterval(interval);

playing=false;

finishGame();

}

}

function spawnHeart(){

if(!playing) return;

const heart=document.createElement("div");

heart.className="gameHeart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*90+"%";
heart.style.top=Math.random()*80+"%";

gameArea.appendChild(heart);

heart.onclick=()=>{

score++;

document.getElementById("score").innerHTML=score;

heart.remove();

spawnHeart();

};

setTimeout(()=>{

heart.remove();

if(playing){

spawnHeart();

}

},1200);

}

function finishGame(){

document.querySelectorAll(".gameHeart").forEach(h=>h.remove());

if(score>=30){

celebrate();

}else{

alert(

"❤️ You scored "+score+

"\n\nPlay again and try reaching 30!"

);

}

}

function celebrate(){

for(let i=0;i<15;i++){

setTimeout(()=>{

if(typeof grandFireworks==="function"){

grandFireworks();

}

},i*300);

}

const win=document.createElement("div");

win.id="winnerCard";

win.innerHTML=`

<h1>🎉 Congratulations 🎉</h1>

<h2>Princess Nainu ❤️</h2>

<p>

You collected every heart,

just like you've collected everyone's love.

Happy Birthday ❤️

</p>

<h3>

With Infinite Love

<br>

❤️ Your Brother Ayush ❤️

</h3>

<button id="closeWinner">

Thank You ❤️

</button>

`;

document.body.appendChild(win);

document.getElementById("closeWinner").onclick=()=>{

win.remove();

};

}