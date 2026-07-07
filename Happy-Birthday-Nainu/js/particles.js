// /* ==========================================
//         PARTICLES.JS
//    Galaxy | Hearts | Stars | Roses
// ==========================================*/

// const body = document.body;

// /* ===============================
//    Create Element
// ===============================*/

// function createParticle(className, symbol, size, duration) {

//     const p = document.createElement("div");

//     p.className = className;
//     p.innerHTML = symbol;

//     p.style.left = Math.random() * 100 + "vw";
//     p.style.fontSize = size + "px";
//     p.style.animationDuration = duration + "s";

//     document.body.appendChild(p);

//     setTimeout(() => {

//         p.remove();

//     }, duration * 1000);

// }

// /* ===============================
//    HEARTS
// ===============================*/

// setInterval(() => {

//     createParticle(
//         "floating-heart",
//         "❤️",
//         18 + Math.random() * 25,
//         8 + Math.random() * 6
//     );

// }, 700);

// /* ===============================
//    ROSES
// ===============================*/

// setInterval(() => {

//     createParticle(
//         "rose",
//         "🌹",
//         20 + Math.random() * 18,
//         10
//     );

// }, 1800);

// /* ===============================
//    PETALS
// ===============================*/

// setInterval(() => {

//     createParticle(
//         "petal",
//         "🌸",
//         18 + Math.random() * 15,
//         12
//     );

// }, 900);

// /* ===============================
//    BUTTERFLIES
// ===============================*/

// setInterval(() => {

//     const b = document.createElement("div");

//     b.className = "butterfly";

//     b.innerHTML = "🦋";

//     b.style.top = Math.random() * 90 + "vh";

//     b.style.left = "-50px";

//     b.style.fontSize = (24 + Math.random() * 12) + "px";

//     body.appendChild(b);

//     let x = -50;
//     let y = Math.random() * window.innerHeight;

//     const fly = setInterval(() => {

//         x += 2;

//         y += Math.sin(x / 50);

//         b.style.left = x + "px";
//         b.style.top = y + "px";

//         if (x > window.innerWidth + 100) {

//             clearInterval(fly);

//             b.remove();

//         }

//     }, 20);

// }, 4000);

// /* ===============================
//    SHOOTING STARS
// ===============================*/

// function shootingStar() {

//     const s = document.createElement("div");

//     s.className = "shooting-star";

//     s.style.top = Math.random() * 250 + "px";

//     s.style.left = window.innerWidth + "px";

//     body.appendChild(s);

//     setTimeout(() => {

//         s.remove();

//     }, 2500);

// }

// setInterval(shootingStar, 3500);

// /* ===============================
//    TWINKLING STARS
// ===============================*/

// for (let i = 0; i < 250; i++) {

//     const star = document.createElement("div");

//     star.className = "tiny-star";

//     star.style.left = Math.random() * 100 + "vw";

//     star.style.top = Math.random() * 100 + "vh";

//     star.style.animationDelay = Math.random() * 5 + "s";

//     body.appendChild(star);

// }

// /* ===============================
//    CURSOR SPARKLES
// ===============================*/

// document.addEventListener("mousemove", (e) => {

//     const spark = document.createElement("div");

//     spark.className = "sparkle";

//     spark.innerHTML = "✨";

//     spark.style.left = e.pageX + "px";

//     spark.style.top = e.pageY + "px";

//     body.appendChild(spark);

//     setTimeout(() => {

//         spark.remove();

//     }, 800);

// });

// /* ===============================
//    AURORA COLORS
// ===============================*/

// const colors = [

// "#ff4fa3",
// "#9b5cff",
// "#00d4ff",
// "#ffd700"

// ];

// setInterval(() => {

//     document.body.style.background =

// `radial-gradient(circle at ${Math.random()*100}% ${Math.random()*100}%,
// ${colors[Math.floor(Math.random()*colors.length)]}22,
// #050816 70%)`;

// }, 6000);

// /* ===============================
//    MAGIC GLOW
// ===============================*/

// setInterval(() => {

//     document.querySelector(".moon").style.boxShadow =

// `0 0 ${40 + Math.random()*60}px white`;

// }, 1200);

/* ===============================
   RANDOM LOVE MESSAGE
===============================*/

const wishes = [

"Happy Birthday ❤️",

"You are loved ❤️",

"My Princess 👑",

"Stay Happy 🌸",

"Mahadev Bless You 🤲",

"Smile Forever 😊"

];

setInterval(() => {

    const msg = document.createElement("div");

    msg.className = "wish";

    msg.innerHTML = wishes[Math.floor(Math.random()*wishes.length)];

    msg.style.left = Math.random()*80 + "vw";

    msg.style.top = Math.random()*80 + "vh";

    body.appendChild(msg);

    setTimeout(() => {

        msg.remove();

    },3000);

},5000);