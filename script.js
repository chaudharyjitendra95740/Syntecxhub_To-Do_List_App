
function addBtn() {
  
  let newTask = document.createElement("li");
  let taskList = document.querySelector("#taskList");
  taskList.appendChild(newTask);
  newTask.textContent = document.querySelector("#inputTask").value;
  document.querySelector("#inputTask").value = '';
  deleteTask(newTask);
}

function deleteTask(newTask) {
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Clear";
  newTask.appendChild(deleteBtn);
  deleteBtn.onclick = function () {
    newTask.remove();
  }
}

