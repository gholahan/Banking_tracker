import React, { useState } from 'react';
import {Trash2 } from 'lucide-react';
import DeleteModalConfirm from './DeleteModalConfirm';

const TaskLists = ({task, toggleTask, removeTask}) => {
   const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
      <div
        key={task.id}
        className="bg-white p-5 rounded-xl shadow border relative"
        >
          {/* Delete Modal */}
          {showDeleteModal && 
          <DeleteModalConfirm
            onClose={() => setShowDeleteModal(false)}
            onDelete={removeTask}
          />}
          {/* Delete Button */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="absolute cursor-pointer right-2 flex items-center gap-1 text-red-400 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-800 hover:text-white "
          >
            <Trash2 size={16} />
            Delete
          </button>

          <input
          type="checkbox"
          className="mr-3"
          checked={task.completed}
          onChange={toggleTask}
          />
          {/* Task Title */}
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">{task.title}</h3>
          </div>

          {/* Assigned + Due Date */}
          <div className="text-sm text-gray-600 mb-2">
            Assigned to: <span className="font-medium">{task.assignedTo || 'Unassigned'}</span>
          </div>

          <div className="text-sm text-gray-600 mb-2">
            Due Date: <span className="font-medium">{task.dueDate}</span>
          </div>

          {/* Description */}
          <p className="text-gray-700 text-sm mt-2">
            {task.description}
          </p>
      </div>

  )
}

export default TaskLists
