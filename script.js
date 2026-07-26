const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    const pendingList = document.getElementById("pendingList");
    const completedList = document.getElementById("completedList");

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    let pending = 0;
    let completed = 0;

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        const top=document.createElement("div");
        top.className="task-top";

        const text=document.createElement("span");
        text.textContent=task.text;

        if(task.completed){
            text.classList.add("completed");
        }

        top.appendChild(text);

        const btns=document.createElement("div");
        btns.className="task-buttons";

        const complete=document.createElement("button");
        complete.textContent=task.completed ? "Undo":"Complete";

        complete.onclick=()=>{
            task.completed=!task.completed;

            if(task.completed){
                task.completedTime=new Date().toLocaleString();
            }

            saveTasks();
            renderTasks();
        };

        const edit=document.createElement("button");
        edit.textContent="Edit";

        edit.onclick=()=>{
            const newText=prompt("Edit task",task.text);

            if(newText){
                task.text=newText;
                saveTasks();
                renderTasks();
            }
        };

        const del=document.createElement("button");
        del.textContent="Delete";

        del.onclick=()=>{
            tasks.splice(index,1);
            saveTasks();
            renderTasks();
        };

        btns.appendChild(complete);
        btns.appendChild(edit);
        btns.appendChild(del);

        top.appendChild(btns);

        const time=document.createElement("div");
        time.className="time";

        if(task.completed){
            time.innerHTML=`Added: ${task.time}<br>Completed: ${task.completedTime}`;
        }else{
            time.innerHTML=`Added: ${task.time}`;
        }

        li.appendChild(top);
        li.appendChild(time);

        if(task.completed){
            completed++;
            completedList.appendChild(li);
        }else{
            pending++;
            pendingList.appendChild(li);
        }

    });

    document.getElementById("pendingCount").textContent=pending;
    document.getElementById("completedCount").textContent=completed;

    document.getElementById("pendingEmpty").style.display=
    pending===0?"block":"none";

    document.getElementById("completedEmpty").style.display=
    completed===0?"block":"none";
}

addBtn.onclick=()=>{

    if(input.value.trim()===""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text:input.value,
        completed:false,
        time:new Date().toLocaleString()
    });

    input.value="";

    saveTasks();
    renderTasks();
};

renderTasks();