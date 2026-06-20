const images = document.querySelectorAll("#page2 img");

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.getElementById("closeModal");

images.forEach((img)=>{
    img.addEventListener("click",function(){

        modal.style.display="flex";
        modalImg.src=this.src;

    });
});

closeBtn.addEventListener("click",()=>{

    modal.style.display="none";

});

modal.addEventListener("click",(e)=>{

    if(e.target===modal){
        modal.style.display="none";
    }

});