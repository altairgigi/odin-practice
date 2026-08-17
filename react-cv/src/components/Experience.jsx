export function Experience({data, onAdd, onChange, onDelete}) {
  return (
    <div className="experience-form">
      <h2>Experience</h2>

      {data.map((item) => {
        return (
          <div key={item.id} className="experience-entry">
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={item.company || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <input
              type="text"
              name="role"
              placeholder="Role"
              value={item.role || ''}
              onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
            />
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={item.description || ''}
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
            <button type="button" className="delete-entry-button" onClick={() => onDelete(item.id)}>
              Delete
            </button>
          </div>
        );
      })}

      <button type="button" className="add-entry-button" onClick={onAdd}>
        Add Experience
      </button>
    </div>
  );
}