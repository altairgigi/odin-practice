import { CreateProject } from "./project.js";
import { CreateTask } from "./task.js";

const Storage = (() => {
  const DATA_KEY = "todo-data";

  function Load() {
    console.log("load test: ", localStorage);
    try {
    const todoData = JSON.parse(localStorage.getItem(DATA_KEY));
    const projects = [];

    todoData.forEach(prj => {
      const project = CreateProject(prj.title);
      const tasks = prj.tasks;
      
      tasks.forEach(tsk => {
        const task = CreateTask(tsk.title, tsk.description, tsk.priority, tsk.date, tsk.isComplete, tsk.id);
        project.AddTask(task);
      });

      projects.push(project);
    });

    return projects;
    }
    catch(error) {
      console.error(error);
    }
  };
  
  function Save(projects) {
    console.log("save test: ", projects);
    const todoData = [];

    projects.forEach(project => {
      const projectData = {};

      projectData.title = project.GetTitle();
      const taskBuffer = project.GetTasks();
      const taskArray = [];

      taskBuffer.forEach(task => {
        const taskData = {};

        taskData.id = task.GetId();
        taskData.title = task.GetTitle();
        taskData.description = task.GetDescription();
        taskData.priority = task.GetPriority();
        taskData.date = task.GetDate();
        taskData.isComplete = task.GetIsComplete();

        console.log("test taskData: ", taskData);
        taskArray.push(taskData);
      });
      console.log("test taskArray: ", taskArray);
      projectData.tasks = taskArray;
      console.log("test projectData: ", projectData);
      todoData.push(projectData);
    });

    console.log("test todoData: ", todoData);
    localStorage.setItem(DATA_KEY, JSON.stringify(todoData));
  };

  return {
    Load,
    Save
  };
})();

export { Storage };