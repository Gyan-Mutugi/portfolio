import React, { useState } from 'react';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import SearchFilter from './components/SearchFilter';
import ProjectList from './components/ProjectList';

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addProject = (newProject) => {
    setProjects([...projects, { id: Date.now(), ...newProject }]);
  };

  const removeProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
   <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="mx-auto max-w-6xl p-4">
      <ProjectForm onAddProject={addProject} />
      <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <ProjectList projects={filteredProjects} onDeleteProject={removeProject} />
    </main>
    </div>
  );
}

export default App;