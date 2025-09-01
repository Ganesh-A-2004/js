var taskname = document.getElementById("taskname")
var taskdescription = document.getElementById("description")
var unorderedList = document.getElementById("bigcontainer")
let containerList = []
function addtask(){
    if(containerList.includes(taskname.value.toLowerCase())){
        alert("This Task is already in the task list")
    }
    else{
        containerList.push(taskname.value.toLowerCase())
        //small list
        var smallList = document.createElement("li")
        //checkbox
        var checkbox = document.createElement("input")
        checkbox.type="checkbox"
        //taskname
        var task = document.createElement("span")
        task.textContent= taskname.value
        //taskdescription
        var taskmatter = document.createElement("p")
        taskmatter.textContent=taskdescription.value
        //delete button
        var deletebutton = document.createElement("button")
        deletebutton.textContent="DeleteTask"
        deletebutton.onclick=Delete
        //adding all the values to smalllist
        smallList.appendChild(checkbox)
        smallList.appendChild(task)
        smallList.appendChild(taskmatter)
        smallList.appendChild(deletebutton)
        
        //adding to unordered list
        unorderedList.append(smallList)
        taskname.value=""
        taskdescription.value=""

    }
    }
function Delete(event){
        const nameoftask = event.target.parentElement.children[1].textContent.toLowerCase()
        containerList= containerList.filter(t => t!==nameoftask)
        event.target.parentElement.remove()   
}