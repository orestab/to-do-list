const input = document.getElementById("input");
const mainButton = document.getElementById("main-button");
const ulContainer = document.getElementById("ul-container");
let savedPlans = JSON.parse(localStorage.getItem("myPlans")) || [];
savedPlans.forEach(plan => {
    createTaskElement(plan);
});
mainButton.addEventListener("click", () => {
    const taskText = input.value.trim();
    if (taskText === "") {
        alert("Add a plan");
        return; 
    }
    createTaskElement(taskText);
    savedPlans.push(taskText);
    localStorage.setItem("myPlans", JSON.stringify(savedPlans));
    
    input.value = "";
});
function createTaskElement(text) {
    const li = document.createElement("li");
    li.innerText = text;
    
    const button = document.createElement("button");
    button.innerText = "delete";
    
    li.appendChild(button);
    ulContainer.appendChild(li);
    button.addEventListener("click", () => {
        ulContainer.removeChild(li);
        savedPlans = savedPlans.filter(p => p !== text);
        localStorage.setItem("myPlans", JSON.stringify(savedPlans));
    });
}