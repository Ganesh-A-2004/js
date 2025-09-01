var button = document.querySelector(".addbutton")
var bigcontainer = document.querySelector(".bigc")
var smallcontainer = document.querySelector(".smallc")
var closebutton = document.querySelector(".close-popup")
button.addEventListener("click",function(){
    bigcontainer.style.display="block"
    smallcontainer.style.display="block"
})
closebutton.addEventListener("mouseover", function(){
    bigcontainer.style.display="none"
    smallcontainer.style.display="none"
})