import { format, parseISO} from "date-fns";
import { enGB } from "date-fns/locale";

const CreateTask = (title, description, priority, date, isComplete, id = null) => {  
  let _id = id || crypto.randomUUID();
  let _title = title;
  let _description = description;
  let _priority = priority;
  let _date = date;
  let _isComplete = isComplete

  const GetId = () => _id;

  const GetTitle = () => _title;

  const GetDescription = () => _description;

  const GetPriority = () => _priority;

  const GetDate = () => _date;

  const GetFormattedDate = () => {
    let parsedDate = parseISO(date);
    return format(parsedDate, 'PPP', { locale: enGB });
  };

  const SetTitle = (newTitle) => {
    if(newTitle.length > 0) {
      _title = newTitle;
    }
  };

  const SetDescription = (newDescription) => {
    if(newDescription.length > 0) {
      _description = newDescription;
    }
  };

  const SetPriority = (newPriority) => {
    if(newPriority !== _priority) {
      _priority = newPriority;
    }
  };

  const SetDate = (newDate) => {
    if(newDate !== _date) {
      _date = newDate;
    }
  };

  const GetIsComplete = () => _isComplete;

  const SetIsComplete = () => {
    if(_isComplete) {
      _isComplete = false;
    }
    else {
      _isComplete = true;
    }
  }

  return {
    GetId,
    GetTitle,
    GetDescription,
    GetPriority,
    GetDate,
    GetFormattedDate,
    GetIsComplete,
    SetTitle,
    SetDescription,
    SetPriority,
    SetDate,
    SetIsComplete
  };
};

export { CreateTask };