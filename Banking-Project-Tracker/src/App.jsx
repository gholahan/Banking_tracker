import React from 'react'
import { createBrowserRouter, createRoutesFromElements, useNavigate } from 'react-router-dom'
import { Route, RouterProvider } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import EditTaskPage from './Pages/EditTaskPage'
import EditProjectPage  from './Pages/EditProjectPage'
import { loader } from './Loaders/Loader'
import ViewProjectPage from './Pages/ViewProjectPage'
import AddProject from './Pages/AddProject'
import AddTask from './Pages/AddTask'
import axios from 'axios'
import {ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {

  const DeleteProject = async (id) => {
   const res =await axios.delete(`http://localhost:4000/projects/${id}`);
  }

  const route = createBrowserRouter(createRoutesFromElements(
    <>
    <Route path='/' element={<HomePage/>}/>
    <Route path='/add-task' element={<AddTask/>}/>
    <Route path='/view-project/:id' element={<ViewProjectPage DeleteProject = {DeleteProject}/>} loader={loader}/>
    <Route path='/edit-project' element={<EditProjectPage/>}/>
    <Route path='/add-project' element ={<AddProject/>}/>
    </>
  ))



  return (
    <>
    <ToastContainer/>
    <RouterProvider router={route}/>
    </>
  )
}

export default App