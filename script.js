const images = document.querySelectorAll("img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let current = 0;

function showImage(index){
    lightbox.style.display = "flex";
    lightboxImg.src = images[index].src;
    lightboxImg.alt = images[index].alt;
}

images.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        current=index;
        showImage(current);

    });

});

nextBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    current++;

    if(current>=images.length){
        current=0;
    }

    showImage(current);

});

prevBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    current--;

    if(current<0){
        current=images.length-1;
    }

    showImage(current);

});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){
        lightbox.style.display="none";
    }

});

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display==="flex"){

        if(e.key==="Escape"){
            lightbox.style.display="none";
        }

        if(e.key==="ArrowRight"){

            current++;

            if(current>=images.length){
                current=0;
            }

            showImage(current);

        }

        if(e.key==="ArrowLeft"){

            current--;

            if(current<0){
                current=images.length-1;
            }

            showImage(current);

        }

    }

});