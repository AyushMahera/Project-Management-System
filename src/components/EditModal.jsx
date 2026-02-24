import { createPortal } from "react-dom";
import { useState } from "react";

const EditModal = ({setShowModal, handleSubmit, val}) => {

    const initialState = {
            title : val.title,
            description : val.description,
            status : val.status,
            dueDate : val.dueDate,
        }
        const [formData, setFormData] = useState(initialState);
    
        function handleForm(e){
            setFormData({...formData, [e.target.name] : e.target.value});
        }

  return createPortal(
    <div
      onClick={() => setShowModal(false)}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className=" w-150 bg-white rounded p-4"
      >
        <div>
          <h1 className="text-2xl font-medium text-center mb-2">
            Edit Project
          </h1>
          <form onSubmit={(e) => handleSubmit(e, {...val,...formData})}>
            <div className="w-full">
              <label htmlFor="title">
                Title{" "}
                <span className="text-red-500" title="required">
                  *
                </span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                value={formData.title}
                onChange={handleForm}
                placeholder="Enter project title"
                className="w-full p-2 border rounded mb-2"
              />
            </div>
            <div className="w-full">
              <label htmlFor="description">
                Description{" "}
                <span className="text-red-500" title="required">
                  *
                </span>
              </label>
              <textarea
                type="text"
                id="description"
                name="description"
                required
                value={formData.description}
                onChange={handleForm}
                placeholder="Enter project description"
                className="w-full h-20 p-2 border rounded resize-none mb-2"
              />
            </div>
            <div className="w-full flex justify-between items-center">
              <div>
                <label htmlFor="status">
                  Status{" "}
                  <span className="text-red-500" title="required">
                    *
                  </span>{" "}
                  :{" "}
                </label>
                <select
                  name="status"
                  id="status"
                  required
                  value={formData.status}
                  onChange={handleForm}
                  className="border px-2 py-2"
                >
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="onHold">On hold</option>
                </select>
              </div>
              <div>
                <label htmlFor="dueDate">Due Date : </label>
                <input
                  type="date"
                  name="dueDate"
                  id="dueDate"
                  value={formData.dueDate}
                  onChange={handleForm}
                  className="border px-2 py-2"
                />
              </div>
            </div>
            <div className="mt-3 w-full flex justify-center items-center gap-3">
              <button className="bg-green-500 py-2 px-4 rounded hover:bg-green-300 transition-colors duration-200 cursor-pointer">
                Ok
              </button>
              <button type="button" onClick={() => setShowModal(false)} className="bg-red-500 py-2 px-4 rounded hover:bg-red-300 transition-colors duration-200 cursor-pointer">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.getElementById("edit-modal"),
  );
};

export default EditModal
