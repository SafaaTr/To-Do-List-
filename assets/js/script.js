const listContainer= document.getElementById("list-container")
const inputBox=document.getElementById("inputBox")
const buttonAdd=document.getElementById("buttonadd")


buttonAdd.addEventListener('click' ,(button)=>{
    if (inputBox.value=="") {
        alert("Please fill in the field")
       
    }else{
        listContainer.innerHTML +=`<li class="list">${inputBox.value} <span class="delete">\u00d7</span> </li>`
        
    }
    inputBox.value="";

    saveData()

})
listContainer.addEventListener('click',(done)=>{

    if (done.target.classList.contains("list")) {
    done.target.classList.toggle("checked")
    saveData()
    }
    else if (done.target.classList.contains("delete")) {
    done.target.parentElement.remove()

    saveData()
}

    
})
const saveData=()=>{
    localStorage.setItem("data", listContainer.innerHTML)
    
}
const read=()=>{
    listContainer.innerHTML= localStorage.getItem("data")
    
}

read() 