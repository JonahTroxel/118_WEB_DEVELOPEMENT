const storageKey = "week8-task-manager-tasks";
const loadDelay = 450;
const saveDelay = 650;
const updateDelay = 450;

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-button");
const statusMessage = document.getElementById("status-message");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyMessage = document.getElementById("empty-message");

let tasks = [];
let isBusy = true;

function setStatus(message, state) {
    statusMessage.textContent = message;
    statusMessage.dataset.state = state;
}

function createTaskId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function saveTasks(nextTasks) {
    localStorage.setItem(storageKey, JSON.stringify(nextTasks));
    tasks = nextTasks;
    renderTasks();
}

function renderTasks() {
    taskList.replaceChildren();

    tasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = task.completed ? "task-item is-complete" : "task-item";

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const toggleButton = document.createElement("button");
        toggleButton.type = "button";
        toggleButton.className = "button button-secondary";
        toggleButton.dataset.action = "toggle";
        toggleButton.dataset.taskId = task.id;
        toggleButton.textContent = task.completed ? "Reopen" : "Complete";
        toggleButton.setAttribute("aria-label", `${task.completed ? "Reopen" : "Complete"} ${task.text}`);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "button button-danger";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.taskId = task.id;
        deleteButton.textContent = "Remove";
        deleteButton.setAttribute("aria-label", `Remove ${task.text}`);

        actions.append(toggleButton, deleteButton);
        item.append(taskText, actions);
        taskList.append(item);
    });

    const remainingTasks = tasks.filter((task) => !task.completed).length;
    taskCount.textContent = `${remainingTasks} remaining · ${tasks.length} total`;
    emptyMessage.hidden = tasks.length > 0;
}

function loadTasks() {
    const savedTasks = localStorage.getItem(storageKey);

    if (savedTasks === null) {
        return [];
    }

    const parsedTasks = JSON.parse(savedTasks);
    const isValidTaskList = Array.isArray(parsedTasks) && parsedTasks.every((task) => (
        task
        && typeof task.id === "string"
        && typeof task.text === "string"
        && typeof task.completed === "boolean"
    ));

    if (!isValidTaskList) {
        throw new Error("Saved task data has an unexpected format.");
    }

    return parsedTasks;
}

function setBusy(busy) {
    isBusy = busy;
    taskInput.disabled = busy;
    addTaskButton.disabled = busy;
    taskList.querySelectorAll("button").forEach((button) => {
        button.disabled = busy;
    });
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    if (!text || isBusy) {
        return;
    }

    setBusy(true);
    setStatus("Saving your task…", "pending");

    window.setTimeout(() => {
        const nextTasks = [...tasks, {
            id: createTaskId(),
            text,
            completed: false
        }];

        try {
            saveTasks(nextTasks);
            taskForm.reset();
            setStatus("Task saved. You can work on it whenever you're ready.", "success");
        } catch (error) {
            console.error("Could not save the task.", error);
            setStatus("The task could not be saved in this browser. Please try again.", "error");
        } finally {
            setBusy(false);
            taskInput.focus();
        }
    }, saveDelay);
});

taskList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button || isBusy) {
        return;
    }

    const { action, taskId } = button.dataset;
    const task = tasks.find((item) => item.id === taskId);
    if (!task) {
        return;
    }

    setBusy(true);
    setStatus(action === "toggle" ? "Updating task…" : "Removing task…", "pending");

    window.setTimeout(() => {
        const nextTasks = action === "toggle"
            ? tasks.map((item) => item.id === taskId
                ? { ...item, completed: !item.completed }
                : item)
            : tasks.filter((item) => item.id !== taskId);

        try {
            saveTasks(nextTasks);
            setStatus(action === "toggle" ? "Task updated." : "Task removed.", "success");
        } catch (error) {
            console.error("Could not update the task list.", error);
            setStatus("The change could not be saved in this browser. Please try again.", "error");
        } finally {
            setBusy(false);
        }
    }, updateDelay);
});

setBusy(true);
window.setTimeout(() => {
    try {
        tasks = loadTasks();
        renderTasks();
        setStatus("Your tasks are ready.", "success");
    } catch (error) {
        console.error("Could not load saved tasks.", error);
        tasks = [];
        renderTasks();
        setStatus("Saved tasks could not be loaded. You can still add new tasks.", "error");
    } finally {
        setBusy(false);
    }
}, loadDelay);
