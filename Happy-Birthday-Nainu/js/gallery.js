/* ==========================================
        PREMIUM PHOTO GALLERY
========================================== */

const galleryImages = [

"images/photo1.jpg",
"images/photo2.jpg",
"images/photo3.jpg",
"images/photo4.jpg",
"images/photo5.jpg",
"images/photo6.jpg",
"images/photo7.jpg",
"images/photo8.jpg",
"images/photo9.jpg",
"images/photo10.jpg",
"images/photo11.jpg",
"images/photo12.jpg"

];

const gallery = document.querySelector(".gallery-grid");

gallery.innerHTML = "";

galleryImages.forEach((img,index)=>{

const card=document.createElement("div");

card.className="photo-card";

card.innerHTML=`

<img src="${img}" alt="photo">

<div class="photo-overlay">

<h3>Princess Nainu </h3>

<p>Love You Bacha ❤️</p>

</div>

`;

gallery.appendChild(card);

});

/* ==========================================
      LIGHTBOX
========================================== */

const lightbox=document.createElement("div");

lightbox.id="lightbox";

lightbox.innerHTML=`

<span id="closeLightbox">&times;</span>

<img id="lightboxImg">

<div id="nextPhoto">❯</div>

<div id="prevPhoto">❮</div>

`;

document.body.appendChild(lightbox);

let current=0;

const photos=document.querySelectorAll(".photo-card img");

photos.forEach((photo,index)=>{

photo.onclick=()=>{

current=index;

showImage();

};

});

function showImage(){

lightbox.style.display="flex";

document.getElementById("lightboxImg").src=

galleryImages[current];

}

document.getElementById("closeLightbox").onclick=()=>{

lightbox.style.display="none";

}

document.getElementById("nextPhoto").onclick=()=>{

current++;

if(current>=galleryImages.length){

current=0;

}

showImage();

}

document.getElementById("prevPhoto").onclick=()=>{

current--;

if(current<0){

current=galleryImages.length-1;

}

showImage();

}

/* ==========================================
      AUTO SLIDESHOW
========================================== */

let slideshow=true;

setInterval(()=>{

if(lightbox.style.display=="flex" && slideshow){

current++;

if(current>=galleryImages.length){

current=0;

}

showImage();

}

},3500);

/* ==========================================
      KEYBOARD SUPPORT
========================================== */

document.addEventListener("keydown",(e)=>{

if(lightbox.style.display!="flex") return;

if(e.key=="ArrowRight"){

current++;

if(current>=galleryImages.length){

current=0;

}

showImage();

}

if(e.key=="ArrowLeft"){

current--;

if(current<0){

current=galleryImages.length-1;

}

showImage();

}

if(e.key=="Escape"){

lightbox.style.display="none";

}

});

/* ==========================================
      PHOTO POP EFFECT
========================================== */

document.querySelectorAll(".photo-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-15px) scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});