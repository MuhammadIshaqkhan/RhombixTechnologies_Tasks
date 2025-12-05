let inputBox = document.getElementById("task");
let todoList = document.getElementById("todo-list");
function addTask() {
  if(inputBox.value === ''){
    alert("Please enter a task");
  }
  else{
    let newTask = document.createElement("li");
    newTask.innerHTML = inputBox.value;
    todoList.appendChild(newTask);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    newTask.appendChild(span);
  }
  inputBox.value = "";
   saveData();
}
document.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
    
  }
} 
);
todoList.addEventListener("click", function(b){
  if(b.target.tagName === "LI"){
    b.target.classList.toggle("check");
   saveData();
  }
  else if(b.target.tagName === "SPAN"){
    b.target.parentElement.remove();
    saveData();
  }
 
}, false);
function saveData(){
  localStorage.setItem("data", todoList.innerHTML);

}
function showTask(){
  todoList.innerHTML = localStorage.getItem("data");
}
showTask();