import React, { useState } from 'react';
import { Plus, Trash2, Download, Eye } from 'lucide-react';

const ResumeTemplateGenerator = () => {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: 'Ziad Taha Frontend Developer',
      email: 'ziad.taha3456@gmail.com',
      phone: '+201028785511',
      linkedin: 'linkedin.com/in/ziad-taha-271216285',
      github: 'github.com/ZiadtahaM',
      location: 'Alexandria, Egypt'
    },
    summary: 'Frontend Developer with 1+ years of experience building responsive web applications using Angular, JavaScript, and modern CSS frameworks. Currently pursuing Bachelor of Computer Science with strong foundation in data structures and algorithms. Proven expertise in user interface development, API integration, and cross-browser compatibility.',
    skills: {
      programmingLanguages: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Python', 'C++'],
      frontendTech: ['Angular', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'SASS', 'jQuery'],
      backendApis: ['NodeJS', 'NestJS', 'RESTful APIs', 'Supabase'],
      devTools: ['Git', 'GitHub', 'NPM', 'Figma', 'Responsive Design', 'Unit Testing']
    },
    experience: [
      {
        title: 'Software Engineering Trainee',
        company: 'ALX Africa',
        period: '09/2022 - 08/2023',
        responsibilities: [
          'Engineered command-line interpreter in C++ demonstrating system programming expertise',
          'Mastered JavaScript, Python, and C with emphasis on data structures and algorithms',
          'Implemented Git version control strategies for collaborative development',
          'Developed web applications using HTML5, CSS3, and RESTful API integration'
        ]
      },
      {
        title: 'Python and Data Analysis Program Participant',
        company: 'IEEE',
        period: '01/2024 - 03/2024',
        responsibilities: [
          'Developed Python proficiency for data manipulation using Pandas, NumPy, and Matplotlib',
          'Executed data analysis projects including cleaning, transformation, and visualization',
          'Created data-driven insights for web application development'
        ]
      },
      {
        title: 'STEM Program Intern',
        company: 'STEM Program',
        period: '07/2023 - 08/2023',
        responsibilities: [
          'Frontend Track: Developed responsive user interfaces using HTML5, CSS3, and JavaScript',
          'Unit Testing Track: Implemented robust unit tests improving code quality and stability',
          'Collaborated with cross-functional teams in agile development environment'
        ]
      }
    ],
    projects: [
      {
        name: 'E-commerce Platform',
        technologies: 'Angular, JavaScript, HTML5, CSS3',
        description: [
          'Developed frontend e-commerce solution with user authentication and product management',
          'Created responsive design with cross-browser compatibility and RESTful API integration'
        ]
      },
      {
        name: 'Food Delivery Website',
        technologies: 'JavaScript, HTML5, CSS3',
        description: [
          'Built dynamic platform with real-time order tracking and intuitive user interface',
          'Implemented responsive design for mobile and desktop compatibility'
        ]
      },
      {
        name: 'Weather Application',
        technologies: 'HTML5, CSS3, JavaScript, API Integration',
        description: [
          'Created responsive weather app with real-time forecast data via third-party API',
          'Optimized user interface for performance and user experience'
        ]
      },
      {
        name: 'Angular Portfolio Website',
        technologies: 'Angular, HTML5, CSS3, TypeScript',
        description: [
          'Designed personal portfolio showcasing Angular proficiency and interactive components',
          'Demonstrated modern UI/UX practices and responsive design principles'
        ]
      }
    ],
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        institution: 'Alexandria University',
        period: 'Expected Graduation: 2026'
      },
      {
        degree: 'Bachelor of Commerce, Accounting',
        institution: 'University of Mansoura',
        period: '06/2019'
      }
    ],
    certifications: [
      'Frontend Angular Development - Route Academy',
      'Backend NestJS Development - Route Academy'
    ]
  });

  const [activeSection, setActiveSection] = useState('personal');
  const [previewMode, setPreviewMode] = useState(false);

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const updateSummary = (value) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };

  const addSkill = (category, skill) => {
    if (skill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: {
          ...prev.skills,
          [category]: [...prev.skills[category], skill.trim()]
        }
      }));
    }
  };

  const removeSkill = (category, index) => {
    setResumeData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: prev.skills[category].filter((_, i) => i !== index)
      }
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        title: '',
        company: '',
        period: '',
        responsibilities: []
      }]
    }));
  };

  const updateExperience = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addResponsibility = (expIndex, responsibility) => {
    if (responsibility.trim()) {
      setResumeData(prev => ({
        ...prev,
        experience: prev.experience.map((exp, i) => 
          i === expIndex ? {
            ...exp,
            responsibilities: [...exp.responsibilities, responsibility.trim()]
          } : exp
        )
      }));
    }
  };

  const removeExperience = (index) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        name: '',
        technologies: '',
        description: []
      }]
    }));
  };

  const updateProject = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map((proj, i) => 
        i === index ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const addProjectDescription = (projIndex, description) => {
    if (description.trim()) {
      setResumeData(prev => ({
        ...prev,
        projects: prev.projects.map((proj, i) => 
          i === projIndex ? {
            ...proj,
            description: [...proj.description, description.trim()]
          } : proj
        )
      }));
    }
  };

  const removeProject = (index) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, {
        degree: '',
        institution: '',
        period: ''
      }]
    }));
  };

  const updateEducation = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addCertification = () => {
    setResumeData(prev => ({
      ...prev,
      certifications: [...prev.certifications, '']
    }));
  };

  const updateCertification = (index, value) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map((cert, i) => 
        i === index ? value : cert
      )
    }));
  };

  const removeCertification = (index) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  const SkillInput = ({ category, placeholder }) => {
    const [newSkill, setNewSkill] = useState('');
    
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {placeholder}
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder={`Add ${placeholder.toLowerCase()}`}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                addSkill(category, newSkill);
                setNewSkill('');
              }
            }}
          />
          <button
            onClick={() => {
              addSkill(category, newSkill);
              setNewSkill('');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {resumeData.skills[category].map((skill, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {skill}
              <button
                onClick={() => removeSkill(category, index)}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>
    );
  };

  const renderFormSection = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
            {Object.entries(resumeData.personalInfo).map(([key, value]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => updatePersonalInfo(key, e.target.value)}
                  placeholder={`Enter ${key}`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            ))}
          </div>
        );
      
      case 'summary':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Professional Summary</h3>
            <textarea
              value={resumeData.summary}
              onChange={(e) => updateSummary(e.target.value)}
              placeholder="Write a brief professional summary highlighting your key skills and experience..."
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        );
      
      case 'skills':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Technical Skills</h3>
            <SkillInput category="programmingLanguages" placeholder="Programming Languages" />
            <SkillInput category="frontendTech" placeholder="Frontend Technologies" />
            <SkillInput category="backendApis" placeholder="Backend & APIs" />
            <SkillInput category="devTools" placeholder="Development Tools" />
          </div>
        );
      
      case 'experience':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Work Experience</h3>
              <button
                onClick={addExperience}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Experience
              </button>
            </div>
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-medium text-gray-800">Experience {index + 1}</h4>
                  <button
                    onClick={() => removeExperience(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateExperience(index, 'title', e.target.value)}
                    placeholder="Job Title"
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, 'company', e.target.value)}
                    placeholder="Company"
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => updateExperience(index, 'period', e.target.value)}
                    placeholder="Period (e.g., 01/2020 - 12/2022)"
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
                  />
                </div>
                <ResponsibilityInput
                  onAdd={(resp) => addResponsibility(index, resp)}
                  responsibilities={exp.responsibilities}
                />
              </div>
            ))}
          </div>
        );
      
      case 'projects':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
              <button
                onClick={addProject}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>
            {resumeData.projects.map((proj, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-medium text-gray-800">Project {index + 1}</h4>
                  <button
                    onClick={() => removeProject(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={proj.name}
                    onChange={(e) => updateProject(index, 'name', e.target.value)}
                    placeholder="Project Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={proj.technologies}
                    onChange={(e) => updateProject(index, 'technologies', e.target.value)}
                    placeholder="Technologies Used (e.g., React, JavaScript, CSS)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <ProjectDescriptionInput
                    onAdd={(desc) => addProjectDescription(index, desc)}
                    descriptions={proj.description}
                  />
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'education':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Education</h3>
              <button
                onClick={addEducation}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Education
              </button>
            </div>
            {resumeData.education.map((edu, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-medium text-gray-800">Education {index + 1}</h4>
                  <button
                    onClick={() => removeEducation(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                    placeholder="Degree (e.g., Bachelor of Computer Science)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                    placeholder="Institution"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={edu.period}
                    onChange={(e) => updateEducation(index, 'period', e.target.value)}
                    placeholder="Period (e.g., Expected Graduation: 2026)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'certifications':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Certifications</h3>
              <button
                onClick={addCertification}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Certification
              </button>
            </div>
            {resumeData.certifications.map((cert, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={cert}
                  onChange={(e) => updateCertification(index, e.target.value)}
                  placeholder="Certification name and issuer"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={() => removeCertification(index)}
                  className="px-3 py-2 text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  const ResponsibilityInput = ({ onAdd, responsibilities }) => {
    const [newResp, setNewResp] = useState('');
    
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Responsibilities
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newResp}
            onChange={(e) => setNewResp(e.target.value)}
            placeholder="Add responsibility/achievement"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                onAdd(newResp);
                setNewResp('');
              }
            }}
          />
          <button
            onClick={() => {
              onAdd(newResp);
              setNewResp('');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ul className="space-y-1">
          {responsibilities.map((resp, index) => (
            <li key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
              • {resp}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const ProjectDescriptionInput = ({ onAdd, descriptions }) => {
    const [newDesc, setNewDesc] = useState('');
    
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Description
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Add project detail/achievement"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                onAdd(newDesc);
                setNewDesc('');
              }
            }}
          />
          <button
            onClick={() => {
              onAdd(newDesc);
              setNewDesc('');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ul className="space-y-1">
          {descriptions.map((desc, index) => (
            <li key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
              • {desc}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyToClipboard = () => {
    const resumeElement = document.getElementById('resume-content');
    if (resumeElement) {
      const resumeText = resumeElement.innerText;
      navigator.clipboard.writeText(resumeText).then(() => {
        alert('Resume content copied to clipboard!');
      });
    }
  };

  const renderPreview = () => (
    <div id="resume-content" className="max-w-4xl mx-auto bg-white p-8 shadow-lg" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {resumeData.personalInfo.name || 'Your Name'}
        </h1>
        <div className="text-gray-600 space-y-1">
          <div className="flex justify-center flex-wrap gap-4 text-sm">
            {resumeData.personalInfo.email && <span>Email: {resumeData.personalInfo.email}</span>}
            {resumeData.personalInfo.phone && <span>Phone: {resumeData.personalInfo.phone}</span>}
          </div>
          <div className="flex justify-center flex-wrap gap-4 text-sm">
            {resumeData.personalInfo.linkedin && <span>LinkedIn: {resumeData.personalInfo.linkedin}</span>}
            {resumeData.personalInfo.github && <span>GitHub: {resumeData.personalInfo.github}</span>}
          </div>
          {resumeData.personalInfo.location && <div className="text-sm">Location: {resumeData.personalInfo.location}</div>}
        </div>
      </div>

      {/* Professional Summary */}
      {resumeData.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
        </div>
      )}

      {/* Technical Skills */}
      {Object.values(resumeData.skills).some(arr => arr.length > 0) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Technical Skills</h2>
          <div className="space-y-2">
            {resumeData.skills.programmingLanguages.length > 0 && (
              <div><strong>Programming Languages:</strong> {resumeData.skills.programmingLanguages.join(', ')}</div>
            )}
            {resumeData.skills.frontendTech.length > 0 && (
              <div><strong>Frontend Technologies:</strong> {resumeData.skills.frontendTech.join(', ')}</div>
            )}
            {resumeData.skills.backendApis.length > 0 && (
              <div><strong>Backend & APIs:</strong> {resumeData.skills.backendApis.join(', ')}</div>
            )}
            {resumeData.skills.devTools.length > 0 && (
              <div><strong>Development Tools:</strong> {resumeData.skills.devTools.join(', ')}</div>
            )}
          </div>
        </div>
      )}

      {/* Work Experience */}
      {resumeData.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Work Experience</h2>
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-gray-900">{exp.title}</h3>
                  <p className="text-gray-700">{exp.company}</p>
                </div>
                <span className="text-gray-600 text-sm">{exp.period}</span>
              </div>
              {exp.responsibilities.length > 0 && (
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex}>{resp}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {resumeData.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Projects</h2>
          {resumeData.projects.map((proj, index) => (
            <div key={index} className="mb-4">
              <div className="mb-2">
                <h3 className="font-bold text-gray-900 inline">{proj.name}</h3>
                {proj.technologies && <span className="text-gray-600"> | {proj.technologies}</span>}
              </div>
              {proj.description.length > 0 && (
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  {proj.description.map((desc, descIndex) => (
                    <li key={descIndex}>{desc}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {resumeData.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Education</h2>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-gray-700">{edu.institution}</p>
                </div>
                <span className="text-gray-600 text-sm">{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {resumeData.certifications.filter(cert => cert.trim()).length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Certifications</h2>
          {resumeData.certifications.filter(cert => cert.trim()).map((cert, index) => (
            <div key={index} className="text-gray-700">{cert}</div>
          ))}
        </div>
      )}
    </div>
  );

  const sections = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'summary', label: 'Summary' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' }
  ];

  if (previewMode) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm px-6 py-4 border-b">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Resume Preview</h1>
            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Print/Save as PDF
              </button>
              <button
                onClick={handleCopyToClipboard}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                Copy Text
              </button>
              <button
                onClick={() => setPreviewMode(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Back to Editor
              </button>
            </div>
          </div>
        </div>
        <div className="p-6">
          {renderPreview()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 border-b">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Resume Template Generator</h1>
          <button
            onClick={() => setPreviewMode(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Eye className="w-4 h-4" />
            Preview Resume
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <button
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-6">
            {renderFormSection()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeTemplateGenerator;