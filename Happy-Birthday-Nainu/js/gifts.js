/*=========================================
        PREMIUM MAGIC GIFTS
=========================================*/

const giftMessages = [

{
title:"💌 A Letter From My Heart",
text:"Dear Nainu,\n\nYou are one of the greatest blessings Mahadev has given me. Watching you grow has filled my heart with happiness. May your life always be full of smiles.\n\n❤️ Your Ashu"
},

{
title:"🌹 A Prayer",
text:"May Mahadev bless you with endless happiness, health, success, peace, and a beautiful future. "
},

{
title:"📸 Our Memories",
text:"Every photo reminds me how lucky I am to have you in my life."
},

{
title:"👑 My Princess",
text:"No matter how old you become, you will always be my little princess."
},

{
title:"🎂 Final Surprise",
text:"Happy Birthday Nainu ❤️\n\nI Love You More Than Words Can Ever Express.\n\nForever.\n\n❤️ Your Ashu"
}

];

const gifts=document.querySelectorAll(".gift");

gifts.forEach((gift,index)=>{

gift.innerHTML=`

<div class="gift-box">

<div class="gift-lid"></div>

<div class="gift-body"></div>

<div class="gift-ribbon-v"></div>

<div class="gift-ribbon-h"></div>

</div>

`;

gift.addEventListener("click",()=>{

openGift(gift,index);

});

});

function openGift(gift,index){

gift.classList.add("opened");

createConfetti();

const overlay=document.createElement("div");

overlay.className="giftOverlay";

overlay.innerHTML=`

<div class="giftCard">

<h1>${giftMessages[index].title}</h1>

<p>${giftMessages[index].text}</p>

<button id="closeGift">Close ❤️</button>

</div>

`;

document.body.appendChild(overlay);

document.getElementById("closeGift").onclick=()=>{

overlay.remove();

}

}

/*==============================
CONFETTI
==============================*/

function createConfetti(){

for(let i=0;i<120;i++){

const c=document.createElement("div");

c.className="giftConfetti";

c.style.left=Math.random()*100+"vw";

c.style.background=

`hsl(${Math.random()*360},100%,60%)`;

c.style.animationDelay=Math.random()+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},4000);

}

}

/*==============================
AUTO GLOW
==============================*/

setInterval(()=>{

gifts.forEach(g=>{

g.style.transform="scale(1.03)";

setTimeout(()=>{

g.style.transform="scale(1)";

},500);

});

},3000);