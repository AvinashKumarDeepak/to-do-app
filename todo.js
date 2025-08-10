
const inputBox = document.getElementById("input-box")

const listContainer = document.getElementById("list-container")

const addBtn = document.getElementById("add-btn")

addBtn.addEventListener("click", addTask);

function addTask(){
    if(inputBox.value.trim() === '' ) {
        console.log("empty input")
        alert("You must write something!");
}

else{
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;         // Adds user's text inside <li>
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML= "\u00d7";            // Add "×" to span tag
    li.appendChild(span);

}
    inputBox.value= ""     // Clean the input box — ready for the next task to be typed.
    saveData();            // Save updated list to localStorage whenever we will add tasks
}

// Handle task check or delete via event delegation
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){             // e holds the info aboth the click
        e.target.classList.toggle("checked");  // If we clicked on LI then it will add checked classname
        saveData();                            // save after delete
    }

    else if(e.target.tagName == "SPAN"){
        e.target.parentElement.remove();       //if we click on span it will remove parent element (LI is parent element)
        saveData();
    }

}, false);

// To restore todo list if it is reloaded
function saveData(){
    localStorage.setItem("data", listContainer.innerHTML)  // whichever content is in list container will be stored in name of data

};

// Load saved tasks from localStorage on page 
function showData(){
    listContainer.innerHTML= localStorage.getItem("data")


};
showData();

// Add clear all tasks button (additional feature)
function clearAllTasks() {
  listContainer.innerHTML = "";
  saveData();
}



// To Add Task on pressing Enter Key

inputBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();     //Call addTask if Enter key is pressed
  }
});


// Dark-mode

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Change button text/icon
  const btn = document.getElementById("theme-toggle");
  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️ Light Mode";
  } else {
    btn.textContent = "🌙 Dark Mode";
  }
});