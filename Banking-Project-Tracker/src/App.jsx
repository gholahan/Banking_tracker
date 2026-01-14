import React from 'react'
import { createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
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
import WelcomePage from './Pages/WelcomePage'
import LogIn from './Pages/LogIn'
import SignUp from './Pages/SignUp'
import ProtectedRoute from './routes/ProtectedRoute'
import PublicRoute from './routes/PublicRoute'

const App = () => {

  const DeleteProject = async (id) => {
   const res =await axios.delete(`http://localhost:4000/projects/${id}`);
  }

  const route = createBrowserRouter(createRoutesFromElements(
    <>
     <Route element ={<ProtectedRoute/>}>
    <Route path='/' element={<HomePage/>}/>
    <Route path='/add-task' element={<AddTask/>}/>
    <Route path='/view-project/:id' element={<ViewProjectPage DeleteProject = {DeleteProject}/>} loader={loader}/>
    <Route path='/edit-project' element={<EditProjectPage/>}/>
    <Route path='/add-project' element ={<AddProject/>}/>
    </Route>

     <Route element ={<PublicRoute/>}>
       <Route path='/welcome' element ={<WelcomePage/>}/>
    <Route path='/login' element ={<LogIn/>}/>
    <Route path='/signup' element={<SignUp/>}/>
    </Route>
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