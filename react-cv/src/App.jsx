import { useState } from 'react'
import './data/defaultData.js'
import './styles/styles.css'

function App() {
  const [cvData, setCvData] = useState(defaultData);

  return (
    <div className='container'>
      <div className='form-column'>
        <GeneralInfo
          data={cvData.generalInfo}
          onChange={changeGeneralInfo}
        />
        <Education
          data={cvData.education}
          onAdd={addEducation}
          onChange={changeEducation}
          onDelete={deleteEducation}
        />
        <Experience
          data={cvData.experience}
          onAdd={addExperience}
          onChange={changeExperience}
          onDelete={deleteExperience}
        />
        <Skills
          data={cvData.skills}
          onAdd={addSkill}
          onDelete={deleteSkill}
        />
      </div>
      <div className='preview-column'>
        <CvPreview data={cvData} />
      </div>
    </div>
  );
}