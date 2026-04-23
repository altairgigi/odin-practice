import { Controller } from "./controller.js";

const Events = (() => {
  function InitEvents() {
    const addProject = document.getElementById("add-project-button");
    const addTask = document.getElementById("add-task-button");
    const projectList = document.getElementById("project-list");
    const taskCointainer = document.getElementById("task-container");

    addProject.addEventListener("click", () => {
      Controller.OpenProjectCreate();
    });

    addTask.addEventListener("click", () => {
      Controller.OpenTaskCreate();
    });

    projectList.addEventListener("click", (e) => {
      const projectItem = e.target.closest(".list-item");

      if(!projectItem) {
        return;
      }

      const index = projectItem.dataset.index;

      if(e.target.classList.contains("project")) {
        Controller.SetProjectActive(index);
      }
      else if(e.target.classList.contains("edit-project-button")) {
        Controller.OpenProjectEdit(index);
      }
      else if(e.target.classList.contains("delete-project-button")) {
        Controller.RemoveProject(index);
      }
    });

    taskCointainer.addEventListener("click", (e) =>{
      const taskCard = e.target.closest(".task-card");

      if(!taskCard) {
        return;
      }

      const id = taskCard.dataset.id;

      if(e.target.classList.contains("edit")) {
        Controller.OpenTaskEdit(id);
      }
      else if(e.target.classList.contains("delete")) {
        Controller.RemoveTask(id);
      }
      else {
        Controller.SetTaskComplete(id);
      }
    });

    const projectForm = document.getElementById("project-form");
    const taskForm = document.getElementById("task-form");

    projectForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dialog = document.getElementById("project-dialog");
      const formData = Object.fromEntries(new FormData(projectForm));
      
      if(dialog.dataset.mode === "create") {
        Controller.AddProject(formData);
      }
      else {
        const index = dialog.dataset.index;
        console.log(index);
        Controller.EditProject(index, formData);
      }

      projectForm.reset();
      delete dialog.dataset.index;
      dialog.close();
    });

    taskForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dialog = document.getElementById("task-dialog");
      const formData = Object.fromEntries(new FormData(taskForm));
      
      if(dialog.dataset.mode === "create") {
        Controller.AddTask(formData);
      }
      else {
        const id = dialog.dataset.id;
        console.log(id);
        Controller.EditTask(id, formData);
      }

      taskForm.reset();
      delete dialog.dataset.id;
      dialog.close();
    });

    const cancelButton = document.querySelectorAll(".dialog-cancel");

    cancelButton.forEach(btn => (
      btn.addEventListener("click", () => {
        const dialog = btn.closest("dialog");
        const form = dialog.querySelector("form");

        form.reset();
        delete dialog.dataset.index;
        delete dialog.dataset.id;
        delete dialog.dataset.mode;
        dialog.close();
      }
    )));
  };

  return {
    InitEvents
  };
})();

export { Events };