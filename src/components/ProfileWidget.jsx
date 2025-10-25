import React, { useState } from 'react';

function ProfileWidget() {
  const [activeTab, setActiveTab] = useState('about');

  // 1. NEW: This function calculates the style for the sliding highlight
  const getHighlightStyle = () => {
    switch(activeTab) {
      case 'experiences':
        return { left: '33.333%' };
      case 'recommended':
        return { left: '65.500%' };
      default: // 'about'
        return { left: '1%' };
    }
  };

  const renderContent = () => {
    // ... (This function doesn't need to change)
    switch (activeTab) {
      case 'about':
        return (
          <p className="mt-4" style={{ color: '#9ca3af' }}>
            I’m Shreyas — a results-driven Full-Stack Developer who loves solving complex challenges with simple, elegant code. I have hands-on experience developing authentication systems, conversational AI tools, real-time dashboards, and smart data-driven applications.

My technical toolkit includes:
React.js, Node.js, Express.js, MongoDB, REST APIs, Docker, GitHub Actions, Cloud Deployments, and DSA problem-solving.

I believe great products come from attention to detail, collaboration, and continuous learning. I’m currently working on advanced DevOps automation and conversational AI to level up my engineering expertise. 
            {/* ... all your lorem ipsum text ... */}
          </p>
        );
      case 'experiences':
        return <p className="mt-4"style={{ color: '#9ca3af' }}>I do have months of hands-on experience in building real-world web applications. During this internship, I have been contributing to the development of modern, scalable products using React.js on the frontend and Node.js, Express, and MongoDB on the backend. I have worked on implementing secure authentication, creating responsive UI components, and developing APIs that ensure efficient communication between the client and server. I collaborate with the engineering team using Git and Agile practices, participate in code reviews, and follow clean coding standards to ensure maintainability. I have also gained exposure to deployments and DevOps workflows using Docker and GitHub Actions. This internship has strengthened my ability to solve problems, understand product-focused requirements, and deliver features that improve user experience and system performance.</p>;
      case 'recommended':
        return <p className="mt-4"style={{ color: '#9ca3af' }}>My recommendations will go here.</p>;
      default:
        return null;
    }
  };

  return (
    <div className="widget-card">
      <div className="d-flex justify-content-between align-items-center">
        <button className="btn btn-icon rounded-circle">
          <i className="bi bi-question-circle-fill"></i>
        </button>

        {/* --- UPDATED NAV PILLS --- */}
        <ul className="nav nav-pills flex-grow-1 mx-3">
          
          {/* 2. NEW: Add the sliding highlight element here */}
          <div className="tab-highlight" style={getHighlightStyle()}></div>

          {/* 3. UPDATED: Removed 'ms-2' from all <li> tags */}
          <li className="nav-item">
            <a
              className={`nav-link ${activeTab === 'about' ? 'active-text' : ''}`}
              href="#"
              onClick={() => setActiveTab('about')}
            >
              About Me
            </a>
          </li>
          <li className="nav-item">
            <a
              className={`nav-link ${activeTab === 'experiences' ? 'active-text' : ''}`}
              href="#"
              onClick={() => setActiveTab('experiences')}
            >
              Experiences
            </a>
          </li>
          <li className="nav-item">
            <a
              className={`nav-link ${activeTab === 'recommended' ? 'active-text' : ''}`}
              href="#"
              onClick={() => setActiveTab('recommended')}
            >
              Recommended
            </a>
          </li>
        </ul>

        <button className="btn btn-icon rounded-circle">
          <i className="bi bi-three-dots"></i>
        </button>
      </div>

      <div className="mt-3 profile-content-scroll">
        {renderContent()}
      </div>
    </div>
  );
}

export default ProfileWidget;