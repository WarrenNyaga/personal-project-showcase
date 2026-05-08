import React, { useState } from 'react';
import ProjectForm from './ProjectForm';
import SearchBar from './SearchBar';
import ProjectList from './ProjectList';

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Initial project description.' }
  ]);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  };

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Personal Project Showcase App</h1>
      <ProjectForm onAdd={addProject} />
      <SearchBar onSearch={setSearchTerm} />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;