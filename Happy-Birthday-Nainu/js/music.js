/*==========================================
        MUSIC CONTROLLER
==========================================*/

const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.20;

let playing = false;

/* -----------------------
   Music Button
----------------------- */

const musicBtn = document.createElement("div");

musicBtn.id = "musicButton";

musicBtn.innerHTML = "🎵";

document.body.appendChild(musicBtn);

/* -----------------------
   Button Style
----------------------- */

musicBtn.style.position="fixed";
musicBtn.style.right="30px";
musicBtn.style.bottom="30px";
musicBtn.style.width="70px";
musicBtn.style.height="70px";
musicBtn.style.borderRadius="50%";
musicBtn.style.display="flex";
musicBtn.style.alignItems="center";
musicBtn.style.justifyContent="center";
musicBtn.style.fontSize="32px";
musicBtn.style.cursor="pointer";
musicBtn.style.zIndex="9999";
musicBtn.style.background="rgba(255,255,255,.15)";
musicBtn.style.backdropFilter="blur(15px)";
musicBtn.style.boxShadow="0 0 20px hotpink";
musicBtn.style.transition=".4s";

/* -----------------------
 Hover
----------------------- */

musicBtn.onmouseenter=()=>{

musicBtn.style.transform="scale(1.15) rotate(15deg)";

}

musicBtn.onmouseleave=()=>{

musicBtn.style.transform="scale(1) rotate(0deg)";

}

/* -----------------------
 Toggle Music
----------------------- */

musicBtn.onclick=()=>{

if(playing){

bgMusic.pause();

playing=false;

musicBtn.innerHTML="🔇";

}else{

bgMusic.play();

playing=true;

musicBtn.innerHTML="🎵";

}

}

/* -----------------------
 Fade In
----------------------- */

function fadeIn(){

bgMusic.volume=0;

let v=0;

let fade=setInterval(()=>{

if(v>=0.20){

clearInterval(fade);

}else{

v+=0.01;

bgMusic.volume=v;

}

},200);

}

/* -----------------------
 Fade Out
----------------------- */

function fadeOut(){

let fade=setInterval(()=>{

if(bgMusic.volume<=0.01){

bgMusic.pause();

clearInterval(fade);

}else{

bgMusic.volume-=0.01;

}

},200);

}

/* -----------------------
 Auto Play
----------------------- */

window.addEventListener("click",()=>{

if(!playing){

bgMusic.play();

playing=true;

fadeIn();

}

},{once:true});

/* -----------------------
 Music Notes
----------------------- */

function createNote(){

const note=document.createElement("div");

note.innerHTML=["🎵","🎶","🎼"][Math.floor(Math.random()*3)];

note.className="musicNote";

note.style.position="fixed";

note.style.right="55px";

note.style.bottom="90px";

note.style.fontSize=(20+Math.random()*15)+"px";

note.style.pointerEvents="none";

note.style.zIndex="9998";

note.style.opacity="1";

document.body.appendChild(note);

let y=90;

let x=55;

const anim=setInterval(()=>{

y+=2;

x+=Math.random()*2-1;

note.style.bottom=y+"px";

note.style.right=x+"px";

note.style.opacity-=0.02;

if(note.style.opacity<=0){

clearInterval(anim);

note.remove();

}

},30);

}

setInterval(()=>{

if(playing){

createNote();

}

},700);

/* -----------------------
 Volume Slider
----------------------- */

const slider=document.createElement("input");

slider.type="range";

slider.min=0;

slider.max=100;

slider.value=20;

slider.id="volumeSlider";

document.body.appendChild(slider);

slider.style.position="fixed";
slider.style.bottom="120px";
slider.style.right="25px";
slider.style.width="120px";
slider.style.zIndex="9999";
slider.style.accentColor="#ff4fa3";

slider.oninput=()=>{

bgMusic.volume=slider.value/100;

};

/* -----------------------
 Pulse Animation
----------------------- */

setInterval(()=>{

if(playing){

musicBtn.style.boxShadow="0 0 40px deeppink";

setTimeout(()=>{

musicBtn.style.boxShadow="0 0 20px hotpink";

},300);

}

},1200);

/* -----------------------
 Keyboard Shortcut

Press M

----------------------- */

document.addEventListener("keydown",(e)=>{

if(e.key==="m" || e.key==="M"){

musicBtn.click();

}

});