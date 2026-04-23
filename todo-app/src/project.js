const CreateProject = (title) => {
  let _title = title;
  const _tasks = [];

  const GetTitle = () => _title;

  const SetTitle = (newTitle) => {
    if(newTitle.length > 0) {
      _title = newTitle;
    }
  };

  const AddTask = (task) => {
    _tasks.push(task);
  };

  const RemoveTask = (id) => {
    const index = _tasks.findIndex(t => t.GetId() === id)
    if(index !== -1) {
      _tasks.splice(index, 1);
    }
  };

  const GetTasks = () => _tasks;

  const GetTask = (id) => {
    return _tasks.find(t => t.GetId() === id);
  };

  return {
    GetTitle,
    SetTitle,
    AddTask,
    RemoveTask,
    GetTasks,
    GetTask
  };
};

export { CreateProject };