import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

function FeedbackModal({ isOpen, onClose, onAdd, editFeedback,onDelete,onUpdate }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "Feature",
    status: "Planned",
    description: "",
  });

  
  const navigate= useNavigate()

  useEffect(() => {
    if (editFeedback) {
      setFormData({
        title: editFeedback.title || "",
        category: editFeedback.category || "Feature",
        status: editFeedback.status || "Planned",
        description: editFeedback.description || "",
      });
    } else {
      setFormData({
        title: "",
        category: "Feature",
        status: "Planned",
        description: "",
      });
    }
  }, [editFeedback, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if(editFeedback){
      onUpdate && onUpdate({...editFeedback, ...formData})
    }
    else{
      onAdd(formData)
    }

  };

  const handleDelete = () => {
    if (!editFeedback) return;
    if(window.confirm("Are you sure you want to delete this feedback")){
      onDelete && onDelete(editFeedback.id);
      navigate("/")
      onClose();
      
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[900vh overflow-y-auto]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {editFeedback ? "Edit Feedback" : "Create New Feedback"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className=" space-y-6">
          <div className="mb-2">
            <label
              className="block text-sm font-bold text-gray-700 mb-2"
              htmlFor=""
            >
              Feedback Title
            </label>
            <input
              placeholder="Add a short, descriptive headline"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>
          <div className="mb-2">
            <label
              className="block text-sm font-bold text-gray-700 mb-2"
              htmlFor=""
            >
              Category
            </label>
            <select
              name=""
              id=""
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              <option value="Feature">Feature</option>
              <option value="UI">UI</option>
              <option value="UX">UX</option>
              <option value="Enhancement">Enhancement</option>
              <option value="Bug">Bug</option>
            </select>
          </div>
          <div className="mb-2">
            <label
              className="block text-sm font-bold text-gray-700 mb-2"
              htmlFor=""
            >
              Status
            </label>
            <select
              name=""
              id=""
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <option value="Planned">Planned</option>
              <option value="In-Progress">In Progress</option>
              <option value="live">Live</option>
            </select>
          </div>
          <div className="mb-2">
            <label
              className="block text-sm font-bold text-gray-700 mb-2"
              htmlFor=""
            >
              Feedback Details
            </label>
            <textarea
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>
          </div>

          <div className="flex gap-4">
            {editFeedback && (
              <button onClick={()=> handleDelete(editFeedback)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-all">
                Delete
              </button>
            )}
            <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-all" onClick={onclose}>
              Cencle
            </button>
            <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-all">
              { editFeedback ? "Save Changes" :"Add Feedback"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FeedbackModal;
