export function CvPreview({data}) {
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className='preview-column'>
      <div className="preview-cv">
        <h1>Curriculum Vitae</h1>
        <div className="preview-section preview-general-info">
          <span className="preview-name">{data.generalInfo.firstName} {data.generalInfo.lastName}</span>
          <span className="preview-info-email">Email: {data.generalInfo.email}</span>
          <span className="preview-info-phone">Phone: {data.generalInfo.phone}</span>
          <span className="preview-info-address">
            Address: {data.generalInfo.address} {data.generalInfo.city}
          </span>
        </div>
        <div className="preview-section">
          <h2>Education</h2>

          {data.education.map((item) => {
            return (
              <div key={item.id} className="education-entry">
                <h3 className="education-title">{item.title}</h3>
                <span className="education-school">{item.school}</span>
                <span className="education-date">{item.dateFrom} - {item.dateTo}</span>
                <span className="education-grade">{item.grade}</span>
              </div>
            );
          })}
        </div>
        <div className="preview-section">
          <h2>Experience</h2>
          
          {data.experience.map((item) => {
            return (
              <div key={item.id} className="experience-entry">
                <h3 className="experience-role">{item.role}</h3>
                <span className="experience-company">{item.company}</span>
                <span className="experience-date">{item.dateFrom} - {item.dateTo}</span>
                <span className="experience-description">{item.description}</span>
              </div>
            );
          })}
        </div>
        <div className="preview-section">
          <h2>Skills</h2>
          
          <div className="preview-skills">
            {data.skills.map((item) => {
              return (
                <div key={item.id} className="skill-entry">
                  <span className="skill-info">{item.skill}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="cv-button">
        <button type='button' className="print-button" onClick={handlePrint}>
          Print / Save
        </button>
      </div>
    </div>
  );
}