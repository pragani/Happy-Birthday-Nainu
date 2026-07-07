/* ==========================================
        MAGICAL MEMORY BOOK
========================================== */

const memoryPages = [

{
image:"images/photo1.jpg",
title:"Once Upon A Time...",
text:"A beautiful little princess came into our lives."
},

{
image:"images/photo2.jpg",
title:"Little Angel",
text:"Your smile made every day brighter."
},

{
image:"images/photo3.jpg",
title:"Growing Up",
text:"Every year you became more kind, more beautiful and more amazing."
},

{
image:"images/photo4.jpg",
title:"Our Memories",
text:"Every photo is a treasure I'll always keep close to my heart."
},

{
image:"images/photo5.jpg",
title:"Today",
text:"Happy Birthday, Nainu ❤️"
}

];

const section = document.createElement("section");
section.id = "memoryBook";

section.innerHTML = `
<h2>📖 Magical Memory Book</h2>

<div class="book">

<div class="page active">

<img id="bookImage" src="${memoryPages[0].image}">

<h2 id="bookTitle">${memoryPages[0].title}</h2>

<p id="bookText">${memoryPages[0].text}</p>

</div>

<div class="bookButtons">

<button id="prevPage">⬅ Previous</button>

<button id="nextPage">Next ➜</button>

</div>

</div>
`;

document.body.insertBefore(
section,
document.getElementById("gallery")
);

let currentPage=0;

const img=document.getElementById("bookImage");
const title=document.getElementById("bookTitle");
const text=document.getElementById("bookText");

function showPage(){

const p=memoryPages[currentPage];

img.style.opacity=0;
title.style.opacity=0;
text.style.opacity=0;

setTimeout(()=>{

img.src=p.image;
title.innerHTML=p.title;
text.innerHTML=p.text;

img.style.opacity=1;
title.style.opacity=1;
text.style.opacity=1;

},300);

}

document.getElementById("nextPage").onclick=()=>{

currentPage++;

if(currentPage>=memoryPages.length){

currentPage=0;

}

showPage();

}

document.getElementById("prevPage").onclick=()=>{

currentPage--;

if(currentPage<0){

currentPage=memoryPages.length-1;

}

showPage();

}

/* Auto Flip */

setInterval(()=>{

currentPage++;

if(currentPage>=memoryPages.length){

currentPage=0;

}

showPage();

},7000);