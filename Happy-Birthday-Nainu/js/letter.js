/*==========================================
        HANDWRITING LETTER
==========================================*/

const fullLetter = `

My Dearest Nainu ❤️,

Happy Birthday, my little princess.

Today is one of the happiest days of my life because it celebrates the day Mahadev blessed our family with someone so precious.

You are not just my sister.

You are my daughter, my happiness, my pride, my little angel and one of the greatest blessings I have ever received.

Every smile of yours gives me peace.

Every achievement of yours makes me proud.

Every tear of yours hurts my heart.

No matter how much you grow...

No matter how old you become...

For me...

You'll always remain my little princess.

I pray that Mahadev fills every day of your life with happiness, success, health, peace, respect and endless love.

May every dream in your heart come true.

May every difficulty become easy.

May every step lead you toward success.

Whenever life becomes difficult...

Always remember...

Your brother will always stand beside you.

Always.

Forever.

Thank you for being part of my life.

I love you more than words can ever explain.

❤️

Happy Birthday My Princess

With Infinite Love,

Your Ashu ❤️

`;

const letterBox = document.querySelector(".letter-box");

letterBox.innerHTML = "";

let index = 0;

function typeLetter(){

    if(index < fullLetter.length){

        letterBox.innerHTML += fullLetter.charAt(index);

        index++;

        letterBox.scrollTop = letterBox.scrollHeight;

        setTimeout(typeLetter,35);

    }

}

/*==========================
START WHEN VISIBLE
==========================*/

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

typeLetter();

observer.disconnect();

}

});

});

observer.observe(document.querySelector("#letter"));

/*==========================
PAPER SOUND
==========================*/

function paperSound(){

const ctx = new (window.AudioContext||window.webkitAudioContext)();

const osc = ctx.createOscillator();

const gain = ctx.createGain();

osc.type = "triangle";

osc.frequency.value = 300;

gain.gain.value = 0.02;

osc.connect(gain);

gain.connect(ctx.destination);

osc.start();

osc.stop(ctx.currentTime+0.04);

}

setInterval(()=>{

if(index<fullLetter.length){

paperSound();

}

},120);