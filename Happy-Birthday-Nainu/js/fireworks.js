/* ==========================================
      PREMIUM CANVAS FIREWORKS
========================================== */

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.id = "fireworksCanvas";

document.body.appendChild(canvas);

canvas.style.position = "fixed";
canvas.style.left = "0";
canvas.style.top = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "999";

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

let particles = [];

class Particle{

    constructor(x,y,color){

        this.x=x;
        this.y=y;

        this.radius=Math.random()*3+2;

        this.color=color;

        const angle=Math.random()*Math.PI*2;
        const speed=Math.random()*8+2;

        this.vx=Math.cos(angle)*speed;
        this.vy=Math.sin(angle)*speed;

        this.life=100;

    }

    update(){

        this.x+=this.vx;
        this.y+=this.vy;

        this.vy+=0.05;

        this.life--;

    }

    draw(){

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

        ctx.fillStyle=this.color;

        ctx.shadowBlur=20;
        ctx.shadowColor=this.color;

        ctx.fill();

    }

}

function randomColor(){

    const colors=[
        "#ff4fa3",
        "#ffd700",
        "#00d4ff",
        "#8a2be2",
        "#00ff99",
        "#ff6633",
        "#ffffff"
    ];

    return colors[Math.floor(Math.random()*colors.length)];

}

function explode(x,y){

    for(let i=0;i<120;i++){

        particles.push(

            new Particle(x,y,randomColor())

        );

    }

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.update();

        p.draw();

        if(p.life<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(animate);

}

animate();

/* Auto Fireworks */

setInterval(()=>{

    explode(

        Math.random()*canvas.width,

        Math.random()*canvas.height*0.6

    );

},3500);

/* Grand Show */

function grandFireworks(){

    let count=0;

    const show=setInterval(()=>{

        explode(

            Math.random()*canvas.width,

            Math.random()*canvas.height*0.6

        );

        count++;

        if(count>20){

            clearInterval(show);

        }

    },350);

}

/* Final Surprise */

const finalBtn=document.getElementById("finalSurprise");

if(finalBtn){

    finalBtn.addEventListener("click",()=>{

        grandFireworks();

    });

}