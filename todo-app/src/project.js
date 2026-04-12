const CreateProject = (name) => {
  let _name = name;
  const _tasks = [];

  const GetName = () => name;

  const SetName = (newName) => {
    if(newName.legth > 0) {
      _name = newName;
    }
  };

  const AddTask = (task) => {
    _tasks.push(task);
  };

  const RemoveTask = (index) => {
    _tasks.splice(index);
  }

  const GetTasks = () => _tasks;

  return {
    GetName,
    SetName,
    AddTask,
    RemoveTask,
    GetTasks
  };
};

export { CreateProject };