import { Task } from "./task.js";
import { PriorityTask } from "./priorityTask.js";

const tasks = [];

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask(){

    try{

        const title =
        document.getElementById("title").value;

        const description =
        document.getElementById("description").value;

        const priority =
        document.getElementById("priority").value;

        const dueDate =
        document.getElementById("dueDate").value;

        let task;

        if(dueDate){

            task = new PriorityTask(
                title,
                description,
                "Pending",
                priority,
                dueDate
            );

        }else{

            task = new Task(
                title,
                description,
                "Pending",
                priority
            );
        }

        tasks.push(task);

        renderTasks();

    }
    catch(error){

        alert(error.message);

    }
}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const div =
        document.createElement("div");

        div.className =
        task.status === "Completed"
        ? "task completed"
        : "task";

        div.innerHTML = `
            ${task.toString()}
            <button data-index="${index}">
                Complete
            </button>
        `;

        div.querySelector("button")
        .addEventListener("click",()=>{

            task.complete();
            renderTasks();

        });

        taskList.appendChild(div);
    });
}
