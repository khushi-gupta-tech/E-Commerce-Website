const bar = document.getElementById('bar');
const nav = document.getElementById('navbar')
const close = document.getElementById('close')

if(bar){
    bar.addEventListener('click',()=>{
        nav.classList.add('active')
    })
}

if(close){
    close.addEventListener('click',()=>{
        nav.classList.remove('active')
    })
}

/* Product page */

const mainImg = document.getElementById('main-img')
const smallImg = document.getElementsByClassName('small-img');

for(let i=0;i<4;i++){
  smallImg[i].onclick =  function(){
    mainImg.src= smallImg[i].src;
   }
}
