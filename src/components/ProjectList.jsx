import React from 'react';
import ProjectItem from './ProjectItem';

const ProjectList = ({ projects, onDeleteProject }) => {
  return (
   <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectItem 
          key={project.id} 
          project={project} 
          onDeleteProject={onDeleteProject} 
        />
      ))}
    </div>
  );
};

export default ProjectList;