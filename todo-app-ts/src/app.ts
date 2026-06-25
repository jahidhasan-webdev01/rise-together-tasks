// Interfaces
interface Todo {
    id: number;
    text: string;
    isCompleted: boolean;
}

// Global ID
let currentID: number = 1;

// Select DOM elements
const formEl = document.getElementById("todo-form") as HTMLFormElement;
const todoEl = document.getElementById("todo-input") as HTMLFormElement;;
const displayTodoEl = document.querySelector("tbody");

formEl?.addEventListener("submit", (e) => {
    e.preventDefault();

    const taskText: string = todoEl.value;
    if (taskText === "") {
        return alert("Todo can't be empty!")
    }

    const newTodo: Todo = {
        id: currentID,
        text: taskText,
        isCompleted: false
    }


    const newRow = document.createElement("tr");
    newRow.className = "border-b hover:bg-gray-50"
    newRow.innerHTML = `
            <td class="pl-4 py-3">${newTodo.id}</td>
            <td class="py-3 todo-text">${newTodo.text}</td>
            <td class="py-3 status">${newTodo.isCompleted ? "Completed" : "Incomplete"}</td>
            <td class="py-3 flex flex-row gap-4 items-center">
                <button class="btn-action btn-complete cursor-pointer text-green-700"> <i class="fa-solid fa-check"></i></button>
                <button class="btn-action btn-edit cursor-pointer text-blue-700"> <i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-action btn-delete cursor-pointer text-red-600"> <i class="fa-solid fa-trash-can"></i></button>
            </td>
    `

    displayTodoEl?.appendChild(newRow)
    currentID++;

    todoEl.value = ""

    // Make todo completed
    newRow.querySelector(".btn-complete")?.addEventListener("click", () => {
        newTodo.isCompleted = true;

        const statusEl = newRow.querySelector(".status");
        if (statusEl) {
            statusEl.textContent = newTodo.isCompleted ? "Completed" : "Incomplete";
        }
    })

    //update todo
    newRow.querySelector(".btn-edit")?.addEventListener("click", () => {
        const textEl = newRow.querySelector(".todo-text");
        if (!textEl) return;

        const currentText = textEl.textContent ?? "";
        const newText: string | null = prompt("Edit your todo:", currentText);

        if (newText === null) return;
        if (newText.trim() === "") {
            return alert("Todo can't be empty!");
        }

        newTodo.text = newText.trim();
        textEl.textContent = newTodo.text;
    });

    // Delete todo
    newRow.querySelector(".btn-delete")?.addEventListener("click", () => {
        newRow.remove();
    });
})
