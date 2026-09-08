document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const taskDate = document.getElementById("task-date");
  const taskTime = document.getElementById("task-time");
  const addBtn = document.getElementById("add-btn");
  const taskList = document.getElementById("task-list");

  // Load tasks from localStorage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function formatDatetime(date, time) {
    if (!date && !time) return "No date";

    let formattedTime = "";
    if (time) {
      let [hours, minutes] = time.split(":");
      hours = parseInt(hours);
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      formattedTime = `${hours}:${minutes} ${ampm}`;
    }

    return date ? `${date} ${formattedTime}`.trim() : formattedTime;
  }

  function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      if (task.completed) li.classList.add("completed");

      const taskText = document.createElement("span");
      taskText.className = "task-text";
      taskText.textContent = `${task.text} (${formatDatetime(task.date, task.time)})`;

      // Actions
      const actions = document.createElement("div");
      actions.className = "task-actions";

      // Complete button
      const completeBtn = document.createElement("button");
      completeBtn.textContent = task.completed ? "Undo" : "Complete";
      completeBtn.addEventListener("click", () => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
      });

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        const newText = prompt("Edit task:", task.text);
        if (newText !== null && newText.trim() !== "") {
          tasks[index].text = newText;
          saveTasks();
          renderTasks();
        }
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      actions.appendChild(completeBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(taskText);
      li.appendChild(actions);
      taskList.appendChild(li);
    });
  }

  addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if (text === "") {
      alert("Please enter a task!");
      return;
    }

    tasks.push({ text, date, time, completed: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
  });

  renderTasks();
});
