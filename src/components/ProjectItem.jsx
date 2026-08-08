import React from 'react';

const ProjectItem = ({ project, onDeleteProject }) => {
  return (
   <div className="overflow-hidden rounded-lg bg-white shadow-md">
    <div className="flex h-40 items-center justify-center bg-gray-200 text-2xl font-bold text-gray-500">
  X
</div>  
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <button onClick={() => onDeleteProject(project.id)}>Delete</button>
    </div>
  );
};

export default ProjectItem;