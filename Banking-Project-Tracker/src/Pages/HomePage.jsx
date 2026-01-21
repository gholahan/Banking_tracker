import React, { useState, useContext } from "react";
import ProjectListing from "../Components/ProjectListing";
import AddProject from "./AddProject";
import { useProjectActions } from "../Hooks/useProject";
import Spinner from "@/Components/Spinner";
import {logout} from '../firebase/auth'
import {LogOut} from 'lucide-react';
import { AuthContext } from '../Context/AuthContext';


const Home = () => {
  const [openModal, setOpenModal] = useState(false);
  const {projects, addProject, loading} = useProjectActions();
  const { userName } = useContext(AuthContext);


  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
     <header className="flex items-center justify-between w-full bg-white shadow-sm px-6 py-3">
        
          <h1 className="text-2xl font-semibold text-gray-800">
            Project Manager
          </h1>
          {userName && (
            <span className="text-lg text-gray-600">
              Welcome, {userName}
            </span>
          )}
          <button
            onClick={logout}
            aria-label="Logout"
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full shadow-md hover:text-white hover:bg-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
      </header>


      <div className="max-w-7xl mx-auto px-4 py-10"> {/*Page Wrapper*/}
        {/* Status Cards */}
        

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
