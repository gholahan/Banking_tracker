import axios from "axios";

const API_URL = 'http://localhost:4000/projects';

// Get all projects
export const getAllProjects = async () => {
  const res = await axios.get(API_URL);
  return res.data;
}

//Get a project
export const getProject = async (id) => {
     const res = await axios.get(`${API_URL}/${id}`);
     return res.data;
}

//create a project
export const createProject = async (projectData) => {
  const res = await axios.post(API_URL, projectData);
  return res.data;
}

//delete a project
export const deleteProject = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  }

//add a task
export const addTaskToProject = async (projectId, newTask)=>{
 const project = await getProject(projectId);

  await axios.put(`${API_URL}/${projectId}`,{
     ...project,
     tasks: [...project.tasks, newTask]
})
};

//delete task
export const deleteTask = async (projectId, taskId) => {
  const project = await getProject(projectId);
     const updatedTasks = project.tasks.filter(t => t.id !== taskId);
     await axios.patch(`${API_URL}/${projectId}`, {
       tasks: updatedTasks
     });
}

export const toggleTaskCompletion = async (projectId, taskId) => {
  const project = await getProject(projectId);  
  const updatedTasks = project.tasks.map(task =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  await axios.patch(`${API_URL}/${projectId}`, {
    tasks: updatedTasks
  });
};

export const handlestSatusChange = async(projectId,newStatus)=>{
  await axios.patch(`${API_URL}/${projectId}`, {
    status:newStatus
  });
}