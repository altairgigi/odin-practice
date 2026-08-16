export function Education({data, onAdd, onChange, onDelete}) {
  return (
    <div className="education-form">
      <h2>Education</h2>

      {data.map((item) => {
        return (
          <div key={item.id} className="education-entry">
            <input
              type="text"
              name="school"
              placeholder="School/University Name"
              value={item.school || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={item.title || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <input
              type="date"
              name="dateFrom"
              placeholder="From"
              value={item.dateFrom || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <input
              type="date"
              name="dateTo"
              placeholder="To"
              value={item.dateTo || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <input
              type="text"
              name="grade"
              placeholder="Final Grade"
              value={item.grade || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <button type="button" className="delete-entry-button" onClick={() => onDelete(item.id)}>
              Delete
            </button>
          </div>
        );
      })}

      <button type="button" className="add-entry-button" onClick={onAdd}>
        Add Education
      </button>
    </div>
  );
}