import React from "react";
import { Link } from "react-router-dom";

const ProjectListing = ({project,tasks,toggleTask}) => {
   return (
    <div className="bg-white rounded-xl shadow-md border p-5">
      
      {/* TITLE */}
      <h3 className="text-xl font-bold mb-2">{project.name}</h3>

      {/* DESCRIPTION */}
      <p className="text-gray-700 text-sm mb-5">
        {project.description}
      </p>

      {/* TASK PREVIEW */}
      <ul className="space-y-2 mb-5">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center">
            <input
              className="mr-2"
              type="checkbox"
              checked={task.completed}
              onClick={()=>{toggleTask(project.id, task.id)}}
            />
            <span className="text-sm">{task.title}</span>
            
          </li>
        ))}
      </ul>
      {project.status}
      <div className="border border-gray-200 mb-5"></div>

      {/* VIEW DETAILS BUTTON */}
      <div className="flex justify-end">
        
        <Link
           to={`/view-project/${project.id}`}
          className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          View Project Details
        </Link>
      </div>
    </div>
  );
};

export default ProjectListing;
