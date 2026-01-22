import { useRevalidator,useNavigate } from 'react-router-dom';
import {deleteProject,deleteTask,addTaskToProject,getAllProjects,createProject, toggleTaskCompletion, handlestSatusChange} from '../Services/Project.services';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useState } from "react";

export function useProjectActions() {
  const [projects,setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const revalidator = useRevalidator();
  const navigate = useNavigate();

  const addTask = async (projectId, newTask) => {
   try {
     await addTaskToProject(projectId, newTask);
    toast.success('Task added successfully');
    revalidator.revalidate();
   } catch (e) {
    console.log(e);
   }
  };

  useEffect(()=> {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const data = await getAllProjects();
        setProjects(data);
      } catch (e) {
        console.error(e);
        toast.error('Error fetching projects');
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  },[]);

  const addProject = async (projectData) => {
    try {
      const res = await createProject(projectData);
      setProjects((prev) => [...prev, res]);
      toast.success('Project added successfully');
    } catch (e) {
      console.log(e);
    }
  };

  const removeProject = async (projectId) => {
   try {
    await deleteProject(projectId);
    toast.error('Project deleted successfully');
   } catch (e) {
    toast.error('Error deleting project', e);
   }
   return navigate('/');
  };

  const removeTask = async (projectId, taskId) => {
   try {
    await deleteTask(projectId, taskId);
    toast.error('Task deleted successfully');
    revalidator.revalidate();
  }catch (e) {
    toast.error('Error deleting task', e);
   }
   
};

  const toggleTask = async (projectId, taskId) => {
    try {
     await toggleTaskCompletion(projectId, taskId);
      revalidator.revalidate();
    } catch (error) {
      toast.error('Error toggling task completion', error);
    }
  }

  const handlestSatus =async (projectId,newStatus) =>{
    setProjects(prev=>({
      ...prev,
      status:newStatus
    }));

    try {
     await handlestSatusChange(projectId,newStatus)
    } catch (error) {
      toast.error( error )
    }
  }

  return {
    addTask,
    removeProject,
    removeTask,
    addProject,
    toggleTask,
    handlestSatus,
    projects,
    loading,
  };
}