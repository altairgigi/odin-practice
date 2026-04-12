const View = (() => {
  const projectList = document.querySelector("#project-list");
  const taskContainer = document.querySelector("#task-container");

  function RenderProjectList(projects) {
    projects.forEach(project => {
      const listItem = document.createElement("button");
      listItem.classList.add("project");
      listItem.textContent = project.GetName();
      
      projectList.appendChild(listItem);
    });
  };

  function RenderTaskContainer(project) {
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
        <h3>${task.GetTitle()}</h3>
        <span>${task.GetDescription()}</span>
        <span>${task.GetDate()}</span>
      `;

      taskContainer.appendChild(taskCard);
    });
  };

  return {
    RenderProjectList,
    RenderTaskContainer
  }
})();

export { View };