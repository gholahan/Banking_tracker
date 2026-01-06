import React from 'react';
import {X} from 'lucide-react';
const DeleteModalConfirm = ({ onClose, onDelete }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-red-500">
          <span className="text-3xl font-bold text-red-500">✕</span>
        </div>

        <h2 className="mb-2 text-center text-xl font-semibold">
          Are you sure?
        </h2>

        <p className="mb-6 text-center text-sm text-gray-500">
          Do you really want to delete this {} ? This process cannot be undone.
        </p>

        <div className="flex justify-center gap-3">
          <button
            onClick={onClose}
            className="rounded-md bg-gray-200 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="rounded-md bg-red-500 px-5 py-2 text-sm font-medium text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModalConfirm;
