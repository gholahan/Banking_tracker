import { X } from "lucide-react";
import {useFormik} from "formik";
import * as yup from 'yup';
import * as React from "react";
import { useState } from "react";
import DatePicker from "../Components/DatePicker"

const AddProject = ({ closeModal,addProject }) => {
  
    const [date, setDate] = useState(null); 

 const formik = useFormik({
    initialValues :{
      name : '',
      status : 'Not Started',
      deadline : null,
      tasks : []
    },
     validationSchema : yup.object({
      name : yup.string().required(),
      status : yup.string().required(),
      deadline : yup.date().required().typeError('invalid type')
     }),
     onSubmit :async values => {
      const payload = {
        ...values,
        deadline : date ? date.toISOString().split("T")[0] : null
      }
       await addProject(payload)
       closeModal()
    }
  });

 const { values, errors, touched, handleChange, handleBlur, handleSubmit,setFieldValue } = formik;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Add New Project</h3>
            <button type="button" onClick={closeModal}>
              <X size={24} />
            </button>
          </div>

          {/* Project Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
              Project Name
            </label>
            <input
              name="name"
              id="name"
              type="text"
              className="w-full border rounded-lg px-3 py-2 focus:border-amber-200"
              value={values.name}
              onChange={handleChange}
            />
            {touched.name && errors.name ? (
              <p className="text-red-500">{errors.name}</p> 
            ): null}
          </div>

          {/* Status */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
              Status
            </label>
            <select
              name="status"
              id="status"
              value={values.status}
              className="w-full border rounded-lg px-3 py-2"
              onChange={handleChange}
              onBlur={handleBlur} 
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          {touched.status && errors.status ? (
              <p className="text-red-500">{errors.status}</p> 
            ): null}
          </div>

          {/* Deadline */}
          <div className="mb-4">
            <DatePicker
              value={date}
              onChange={(date) => {
                setDate(date);
                setFieldValue("deadline", date);
              }}
            />

            {touched.deadline && errors.deadline ? (
              <p className="text-red-500">{errors.deadline}</p> 
            ): null}
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              type="submit"
              className="cursor-pointer flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Create
            </button>

            <button
              type="button"
              onClick={closeModal}
              className="flex-1 bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProject;