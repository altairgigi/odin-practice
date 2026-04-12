import { CreateProject } from "./project.js";
import { CreateTask } from "./task.js";
import { View } from "./view.js";

let projects = [];
let activeProject = null;

const Controller = (() => {
  function InitApp() {
    const defaultProject = CreateProject("Default");

    const task1 = CreateTask("Make coffee", "Prepare coffee for two people", 0, "24-04-2026", false);
    const task2 = CreateTask("Take out trash", "Take out trash", 1, "20-04-2026", false);
    const task3 = CreateTask("Wash dishes", "Wash dishes and glasses", 2, "14-04-2026", true);

    defaultProject.AddTask(task1);
    defaultProject.AddTask(task2);
    defaultProject.AddTask(task3);

    projects.push(defaultProject);
    activeProject = defaultProject;

    console.log("Initialised app:", projects);
    console.table(activeProject.GetTasks());

    View.RenderProjectList(projects);
    View.RenderTaskContainer(activeProject);
  };

  return {
    InitApp,
  };
})();

export { Controller };