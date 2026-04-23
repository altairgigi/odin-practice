const View = (() => {
  const projectList = document.querySelector("#project-list");
  const taskContainer = document.querySelector("#task-container");

  function RenderProjectList(projects, activeIndex) {
    projectList.innerHTML = " ";

    projects.forEach((project, index) => {
      const listItem = document.createElement("div");
      listItem.classList.add("list-item");

      listItem.innerHTML = `
        <span class="project">${project.GetTitle()}</span>
        <div class="project-buttons">
          <button class="edit-project-button">Edit</button>
          <button class="delete-project-button">Delete</button>
        </div>
      `;

      listItem.dataset.index = index;

      if(index == activeIndex) {
        listItem.classList.add("active");
      }

      projectList.appendChild(listItem);
    });
  };

  function RenderTaskContainer(project) {
    taskContainer.innerHTML = " ";

    if(project != null) {
      const tasks = project.GetTasks();

      tasks.forEach(task => {
        const taskCard = document.createElement("div");
        taskCard.classList.add("task-card");
        
        if(task.GetPriority() == 1) {
          taskCard.classList.add("priority-low");
        }
        else if(task.GetPriority() == 2) {
          taskCard.classList.add("priority-high");
        }

        if(task.GetIsComplete()) {
          taskCard.classList.add("completed");
        }

        taskCard.innerHTML = `
          <span class="title">${task.GetTitle()}</span>
          <span class="description">${task.GetDescription()}</span>
          <span class="date">${task.GetFormattedDate()}</span>
          <div class="task-buttons">
            <button class="task-button edit">Edit</button>
            <button class="task-button delete">Delete</button>
          </div>
        `;

        taskCard.dataset.id = task.GetId();

        taskContainer.appendChild(taskCard);
      });
    }
  };

  function RenderProjectDialog(project, index) {
    const projectDialog = document.getElementById("project-dialog");

    if(project) {
      document.getElementById("project-title-input").value = project.GetTitle();

      projectDialog.dataset.index = index;
      projectDialog.dataset.mode = "edit";
    }
    else {
      document.querySelector("form").reset();

      projectDialog.dataset.mode = "create";
    }

    projectDialog.showModal();
  };

  function RenderTaskDialog(task) {
    const taskDialog = document.getElementById("task-dialog");
    
    if(task) {
      document.getElementById("task-description-input").value = task.GetDescription();
      document.getElementById("task-priority-input").value = task.GetPriority();
      document.getElementById("task-date-input").value = task.GetDate();
      document.getElementById("task-title-input").value = task.GetTitle();

      taskDialog.dataset.id = task.GetId();
      taskDialog.dataset.mode = "edit";
    }
    else {
      document.querySelector("form").reset();

      taskDialog.dataset.mode = "create";
    }

    taskDialog.showModal();
  };

  return {
    RenderProjectList,
    RenderTaskContainer,
    RenderProjectDialog,
    RenderTaskDialog
  }
})();

export { View };