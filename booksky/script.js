var addbutton = document.querySelector(".add-button")
var cancelbutton = document.querySelector(".cancel-popup-button")
var bookaddbutton = document.querySelector(".add-book-button")
var outerpopup = document.querySelector(".popup-outer")
var innerpopup = document.querySelector(".popup-inner")
addbutton.addEventListener("click",function(){
    outerpopup.style.display="block"
    innerpopup.style.display="block"
})
cancelbutton.addEventListener("click",function(event){
    event.preventDefault()
    outerpopup.style.display="none"
    innerpopup.style.display="none"
})
//title id: "book-title-input", author: book-author-input, description: book-description-input, big container:container, small container: booklist-container
var totalcontainer = document.querySelector(".container")
var title = document.querySelector("#book-title-input")
var author = document.querySelector("#book-author-input")
var description = document.querySelector("#book-description-input")

bookaddbutton.addEventListener("click", function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class", "booklist-container")
    div.innerHTML=`<h2>${title.value}</h2>
    <h3>${author.value}</h3>
    <p>${description.value}</p>
    <button class="delete-button" onclick="deleteList(event)">Delete</button>`
    totalcontainer.append(div)
    outerpopup.style.display="none"
    innerpopup.style.display="none" 
    title.value=""
    author.value=""
    description.value=""  
})
function deleteList(event){
    event.target.parentElement.remove()
}

