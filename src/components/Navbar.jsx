import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../redux/features/userSlice";
import { useNavigate } from "react-router";
import ProjectModal from "./ProjectModal";
import { useEffect, useState } from "react";
import { createProject } from "../redux/features/projectSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loggedUser = useSelector(state => state.users.loggedUser)
  const projects = useSelector(state => state.projects.projects)
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])
  

  function handleSubmit(e, data){
    e.preventDefault()
    dispatch(createProject({id : Date.now(), userId : loggedUser, ...data}));
    setShowModal(false);
    alert('Project created')
  }



  return (
    <div className="top-0 h-[10vh] w-full bg-orange-500 flex items-center p-5">
      <div className="flex justify-between w-full">
        <h1 onClick={() => navigate('/')} className="text-2xl font-bold hover:text-white transition-colors duration-200 cursor-pointer">Project Management</h1>
        <div className="flex gap-3">
          <button
          onClick={() => setShowModal(true)}
          className="bg-white py-2 px-1 text-xl rounded cursor-pointer">
            Create New Project
          </button>
          <button
            onClick={() => {
              dispatch(logOut());
              navigate("/login");
            }}
            className="bg-white py-1 px-2 text-xl rounded cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {showModal && <ProjectModal setShowModal= {setShowModal} handleSubmit={handleSubmit} />}
    </div>
  );
};

export default Navbar;
