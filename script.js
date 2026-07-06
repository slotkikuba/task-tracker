let taskField = document.getElementById("taskList")

class task {
    constructor(status = false, desc) {
        this.status = status
        this.desc = desc
    }
}

let taskList = []

function changeStatus(taskList) {
    taskField.addEventListener("click", function(event) {
        if(event.target.type === "checkbox") {
            let index = event.target.dataset.index
            taskList[index].status = !taskList[index].status
            renderTasks(taskList)
        }
    })
}

function deleteTask(taskList) {
    taskField.addEventListener("click", function(event) {
        if(event.target.tagName === "IMG") {
            let liElement = event.target.closest("li")
            let index = liElement.dataset.index
            taskList.splice(index, 1)
            renderTasks(taskList)
        }
    })
}

function renderTasks(taskList) {
    taskField.innerHTML = "";
    let index = 0
    taskList.forEach(task => {
        let isDoneClass = task.status ? "done" : "";
        let isCheckedAttr = task.status ? "checked" : "";

        taskField.innerHTML += `
            <li data-index="${index}" class="${isDoneClass}">
                <div>
                    <input type="checkbox" data-index="${index}" ${isCheckedAttr}>
                    ${task.desc}
                </div>
                <img src="assets/trash.png" alt="trashicon">
            </li>`
        index += 1
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === 'Enter') {
        let taskInput = document.querySelector("input").value
        let newTask = new task(false, taskInput)
        taskList.push(newTask)
        renderTasks(taskList)
        document.querySelector("input").value = ""
    }
})

changeStatus(taskList)
deleteTask(taskList)