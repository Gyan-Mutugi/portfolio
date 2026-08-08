import React, { useState } from "react";

const ProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) return;

    onAddProject({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <div className="mb-6 rounded-lg bg-white p-6 shadow">
      <h3 className="mb-4 text-xl font-bold text-gray-800">Add Project </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700"> Title</label>
          <input
            type="text"
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>

          <input
            type="text"
            placeholder="Description of the project"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>
         <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white "
        >
          Add Project
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;