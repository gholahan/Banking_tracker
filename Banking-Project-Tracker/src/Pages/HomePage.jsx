import React, { useState } from "react";
import ProjectListing from "../Components/ProjectListing";
import AddProject from "./AddProject";
import { useProjectActions } from "../Hooks/useProject";
import Spinner from "@/Components/Spinner";
import {logout} from '../firebase/auth'

const Home = () => {
  const [openModal, setOpenModal] = useState(false);
  const {projects, addProject, toggleTask,loading} = useProjectActions();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
     <header className="flex items-center justify-between w-full bg-white shadow-sm px-6 py-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Project Manager
        </h1>
          <button
            onClick={logout}
            className="rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition"
          >
            Log out
          </button>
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

        {loading ? (
            <Spinner />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectListing
                  key={project.id}
                  toggleTask={toggleTask}
                  project={project}
                  tasks={project.tasks}
                />
              ))}
            </div>
          )}

      </div>
    </div>
  );
};

export default Home;
