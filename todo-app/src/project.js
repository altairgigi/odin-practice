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
    _SortTasks();
  };

  const RemoveTask = (id) => {
    const index = _tasks.findIndex(t => t.GetId() === id)
    if(index !== -1) {
      _tasks.splice(index, 1);
    }
  };

  const GetTask = (id) => {
    return _tasks.find(t => t.GetId() === id);
  };

  const GetTasks = () => _tasks;

  const _SortTasks = () => {
    _tasks.sort((a, b) => {
      const dateA = a.GetDate();
      const dateB = b.GetDate();

      return dateA.localeCompare(dateB);
    });
  };

  return {
    GetTitle,
    SetTitle,
    AddTask,
    RemoveTask,
    GetTask,
    GetTasks
  };
};

export { CreateProject };