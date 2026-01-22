import React, {useState } from "react";
import { useLoaderData, Link} from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import AddTask from "./AddTask";
import { useProjectActions } from "../Hooks/useProject";
import TaskLists from "../Components/taskLists";
import { Button } from "@/components/ui/button"
import DeleteModal from "@/Components/DeleteModalConfirm";


const ViewProjectPage = () => {
  const project = useLoaderData(); // loads the project data
  const [openModal, setOpenModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [newStatus,setNewStatus] = useState(project.status);

  const { addTask, removeProject, removeTask, toggleTask,handlestSatus } = useProjectActions();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">

         <section>
            <div className="container m-auto py-2 px-6">
              <Link
                to="/"
                className="text-indigo-500 hover:text-indigo-600 flex items-center"
              >
                <FaArrowLeft className='mr-2'/> Back to Homepage
              </Link>
            </div>
         </section>
         <div className="bg-white p-6 rounded-xl shadow mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">

            <div>  
              <h1 className="text-3xl font-bold mb-1">{project.name}</h1>
              <p className="text-gray-600 text-sm mb-2">{project.description}</p>
              <p className="text-sm text-gray-500">
                Deadline: <span className="font-medium">{project.deadline}</span>
              </p>
            </div>
              <select
                value={newStatus}
                onChange={(e) => {
                  const value = e.target.value;
                  setNewStatus(value);
                  handlestSatus(project.id, value);
                }}
                className="border-2 border-black/10 rounded p-2"
              >
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
          </div>
        </div>
        <h2 className="text-2xl font-semibold mb-4">Tasks</h2>
        <div className="space-y-4">
          {project ?.tasks && project?.tasks.length > 0 ? (
            project.tasks.map((task) => (
              <TaskLists
               key={task.id}
               task={task}
               projectId={project.id}
               toggleTask={() => toggleTask(project.id, task .id)}
               removeTask={() => removeTask(project.id, task.id)}
              />
           ))
          ) : (
            <p className="text-gray-500 text-center py-8">No tasks yet. Add one to get started!</p>
          )}
        </div>

          {/* ADD TASK MODAL */}
         {openModal && (
        <AddTask
          closeModal={() => {setOpenModal(false);}}
          projectId={project.id}
          submitTask={addTask}
        />
      )}

        {/* ADD & DELETE BUTTONS */}
        <div className="flex justify-between mt-4">
          <Button
            onClick={() => { setOpenModal(true); }}
            className="p-6 "
          >
            Add Task
          </Button>

          <button
            onClick={() => {setShowDeleteModal(true);}}
            className="bg-red-700 rounded-lg py-3 px-3 text-white cursor-pointer hover:bg-red-800"
          >
            Delete Project
          </button>
        </div>

        {/* DELETE CONFIRMATION MODAL */}
        {showDeleteModal && (
          <DeleteModal
          onClose={() => setShowDeleteModal(false)}
          onDelete={() => removeProject(project.id)} 
          />
        )}
      </div>
    </div>
  );
};

export default ViewProjectPage;