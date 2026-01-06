import React, { useState } from 'react'
import { X } from 'lucide-react';
import {useFormik} from 'formik' 
import * as yup from 'yup';
import DatePicker from '@/Components/DatePicker';

const AddTask = ({closeModal,projectId,submitTask}) => {

  const [date, setDate] = useState(null);

const formik = useFormik({
  initialValues:{
    id : Date.now().toString(),
    title : '',
    description: '',
    assignedTo: '',
    dueDate: '',
  },
  validationSchema: yup.object({
    title :  yup.string().required(),
    description :  yup.string().required(),
    assignedTo :  yup.string().required(),
    dueDate : yup.date().required().typeError('invalid type')
  }),
  onSubmit: async values =>{
    submitTask(projectId,values);
  closeModal();
  }
})

 const { values, errors, touched, handleChange, handleBlur, handleSubmit,setFieldValue } = formik;


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <form onSubmit={handleSubmit}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Add New task</h3>
            <button
              onClick={closeModal}
              type="button" >
              <X size={24} />
            </button>
          </div>

          {/* Task Title */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
            Title
            </label>
            <input
              name='title'
              id='title'
              type="text"
              className="w-full border rounded-lg px-3 py-2"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.title && errors.title ? (
              <p className="text-red-500">{errors.title}</p> 
            ): null}
          </div>

          {/* Task description */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
              Description
            </label>
            <textarea
             name='description'
             id='description'
             className='rounded border-2 w-full px-3 py-1'
             value={values.description}
             onChange={handleChange}
             onBlur={handleBlur}
             rows={4}
            >
            </textarea>
            {touched.description && errors.description ? (
              <p className="text-red-500">{errors.description}</p> 
            ): null}
          </div>

          {/* Assinged To */}
          <div className="mb-4">
            <label className='block text-sm mb-2'>
               Assinged To
            </label>
            <input 
              name='assignedTo'
              id='assignedTo'
              className='border-2 rounded w-half py-1 px-2'
              type="text"
              value={values.assignedTo}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.assignedTo && errors.assignedTo ? (
              <p className="text-red-500">{errors.assignedTo}</p> 
            ): null}
          </div>

          {/* Due Date */}
          <div className='mb-4'>
            <DatePicker
             value={date}
             onChange={(date)=>{
              setDate(date);
                setFieldValue('dueDate', date);
             }}
            />
            {touched.dueDate && errors.dueDate ? (
              <p className="text-red-500">{errors.dueDate}</p> 
            ): null}
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
            type="submit"
            className="cursor-pointer flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              ADD
            </button>

            <button
            onClick={closeModal}
            type="button"
            className="flex-1 bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTask