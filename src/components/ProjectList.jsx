import { useDispatch } from "react-redux";
import { deleteProject, editProject } from "../redux/features/projectSlice";
import { useState } from "react";
import EditModal from "./EditModal";
import { useNavigate } from "react-router";

const ProjectList = ({ val }) => {
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();

  function handleSubmit(e, data) {
    e.preventDefault();
    dispatch(editProject(data));
    setShowModal(false);
    alert("Preject Edited!");
  }

  const navigate = useNavigate();

  return (
    <div className=" flex justify-between border h-15 items-center rounded-2xl p-5">
      <h3 className="text-xl font-medium">
        {val.title}{" "}
        <span className="text-sm text-gray-500 ">( {val.status} )</span>
      </h3>
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/projects/${val.id}`)}
          className="bg-green-500 px-2 py-1 rounded text-white hover:bg-green-300 transition-colors duration-200 cursor-pointer"
        >
          View
        </button>
        <button
          onClick={() => setShowModal(true)}
          className="bg-yellow-500 px-2 py-1 rounded text-white hover:bg-yellow-300 transition-colors duration-200 cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => dispatch(deleteProject(val.id))}
          className="bg-red-500 px-2 py-1 rounded text-white hover:bg-red-300 transition-colors duration-200 cursor-pointer"
        >
          Delete
        </button>
      </div>
      {showModal && (
        <EditModal
          setShowModal={setShowModal}
          handleSubmit={handleSubmit}
          val={val}
        />
      )}
    </div>
  );
};

export default ProjectList;
