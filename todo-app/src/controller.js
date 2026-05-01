import { CreateProject } from "./project.js";
import { CreateTask } from "./task.js";
import { Events } from "./events.js";
import { View } from "./view.js";
import { Storage } from "./storage.js"

let _projects = [];
let _activeProject = null;

const Controller = (() => {
  function InitApp() {
    if(localStorage.getItem("todo-data") !== null) {
      _projects = Storage.Load();
      _activeProject = _projects[0];
    }
    else{
      const defaultProject = CreateProject("Default");

      const task1 = CreateTask("Make coffee", "Prepare coffee for two people", 0, "2026-04-26", false);
      const task2 = CreateTask("Take out trash", "Take out trash", 1, "2026-04-20", false);
      const task3 = CreateTask("Wash dishes", "Wash dishes and glasses", 2, "2026-04-14", true);

      defaultProject.AddTask(task1);
      defaultProject.AddTask(task2);
      defaultProject.AddTask(task3);

      _projects.push(defaultProject);
      _activeProject = defaultProject;

      console.log("Initialised app:", _projects);
      console.table(_activeProject.GetTasks());
      Storage.Save(_projects);
    }

    View.RenderProjectList(_projects, 0);
    View.RenderTaskContainer(_activeProject);
    Events.InitEvents();
  };

  function AddProject(data) {
    const newProject = CreateProject(data.title);

    _projects.push(newProject);
    _SortProjects();
    _activeProject = newProject;

    Storage.Save(_projects);
    View.RenderProjectList(_projects, _projects.length - 1);
    View.RenderTaskContainer(_activeProject);
  };

  function EditProject(index, data) {
    const project = _projects[index];
    project.SetTitle(data.title);
    _SortProjects();

    Storage.Save(_projects);
    View.RenderProjectList(_projects, index);
  };

  function RemoveProject(index) {
    _projects.splice(index, 1);

    if(_projects.length > 0) {
      _activeProject = _projects[0];
    }
    else {
      _activeProject = null;
    }

    Storage.Save(_projects);
    View.RenderProjectList(_projects);
    View.RenderTaskContainer(_activeProject);
  };

  function SetProjectActive(index) {
    _activeProject = _projects[index];

    View.RenderProjectList(_projects, index);
    View.RenderTaskContainer(_activeProject);
  };

  function _SortProjects() {
    _projects.sort((a, b) => {
      const titleA = a.GetTitle().toLowerCase();
      const titleB = b.GetTitle().toLowerCase();

      return titleA.localeCompare(titleB);
    });
  };

  function AddTask(data) {
    const newTask = CreateTask(data.title, data.description, data.priority, data.date, false);

    _activeProject.AddTask(newTask);

    Storage.Save(_projects);
    View.RenderTaskContainer(_activeProject);
  };

  function EditTask(id, data) {
    const task = _activeProject.GetTask(id);

    task.SetTitle(data.title);
    task.SetDescription(data.description);
    task.SetPriority(data.priority);
    task.SetDate(data.date);

    Storage.Save(_projects);
    View.RenderTaskContainer(_activeProject);
  };

  function RemoveTask(id) {
    _activeProject.RemoveTask(id);

    Storage.Save(_projects);
    View.RenderTaskContainer(_activeProject);
  };

  function SetTaskComplete(id) {
    _activeProject.GetTask(id).SetIsComplete();

    Storage.Save(_projects);
    View.RenderTaskContainer(_activeProject);
  };

  function OpenProjectCreate() {
    View.RenderProjectDialog(null);
  };

  function OpenProjectEdit(index) {
    const project = _projects[index];

    View.RenderProjectDialog(project, index);
  };

  function OpenTaskCreate() {
    View.RenderTaskDialog(null);
  };

  function OpenTaskEdit(id) {
    const task = _activeProject.GetTask(id);

    View.RenderTaskDialog(task);
  };

  return {
    InitApp,
    AddProject,
    EditProject,
    RemoveProject,
    SetProjectActive,
    AddTask,
    EditTask,
    RemoveTask,
    SetTaskComplete,
    OpenProjectCreate,
    OpenProjectEdit,
    OpenTaskCreate,
    OpenTaskEdit
  };
})();

export { Controller };