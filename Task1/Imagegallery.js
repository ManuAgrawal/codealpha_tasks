let images = document.querySelectorAll(".gallery img")
let index = 0

function showImage(img){

document.getElementById("box").style.display="block"
document.getElementById("big").src = img.src

for(let i=0;i<images.length;i++){
if(images[i].src == img.src){
index = i
}
}

}

function next(){

index++

if(index >= images.length){
index = 0
}

document.getElementById("big").src = images[index].src

}

function prev(){

index--

if(index < 0){
index = images.length-1
}

document.getElementById("big").src = images[index].src

}

function closeBox(){
document.getElementById("box").style.display="none"
}