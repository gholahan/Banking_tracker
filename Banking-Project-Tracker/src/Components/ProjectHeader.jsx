import React, { useEffect, useState } from 'react'

const ProjectHeader = ({project}) => {
  

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">

            <div>  
              <h1 className="text-3xl font-bold mb-1">{project.name}</h1>
              <p className="text-gray-600 text-sm mb-2">{project.description}</p>
              <p className="text-sm text-gray-500">
                Deadline: <span className="font-medium">{project.deadline}</span>
              </p>
            </div>

            <span
              className={`
                px-3 py-1 rounded-lg text-sm font-medium mt-4 sm:mt-0
              `}
            >
              <select
              className=' border-2 border-black/10 rounded p-2'
              
              >
                <option>Not started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </span>
          </div>
        </div>
  )
}

export default ProjectHeader