import React, { useState } from "react";
import ProjectListing from "../Components/ProjectListing";
import AddProject from "./AddProject";
import { useProjectActions } from "../Hooks/useProject";
import Spinner from "@/Components/Spinner";

const Home = () => {
  const [openModal, setOpenModal] = useState(false);
  const {projects, addProject, toggleTask,loading} = useProjectActions();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <header className="w-full bg-white shadow-sm p-4">
        <h1 className="text-2xl font-semibold">Project Manager</h1>
      </header>

      {/* PAGE WRAPPER */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Available projects
          </h2>

          <button
            onClick={() => setOpenModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            + Add Project
          </button>
        </div>

        {openModal && (
          <AddProject closeModal={() => setOpenModal(false)} addProject={addProject} />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading? Spinner :( projects.map((project) => (
            <ProjectListing
              toggleTask={toggleTask}
              key={project.id}
              project={project}
              tasks={project.tasks}
            />
          )))}
        </div>
      </div>
    </div>
  );
};

export default Home;
