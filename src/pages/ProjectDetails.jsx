import { Navigate, useNavigate, useParams } from "react-router"
import Navbar from "../components/Navbar"
import { useSelector } from "react-redux";

const ProjectDetails =() => {

    const {id} = useParams();
    const navigate = useNavigate();    
    const project = useSelector(state => state.projects.projects).filter(val => val.id === Number(id))[0]
    
    return(
        <div>
            <Navbar />
            <div className="h-[83vh] w-full flex justify-center items-center">
                <div className="w-80 bg-gray-300 p-4 rounded-xl">
                    <h2 className="text-xl font-bold text-center mb-3">Project Details</h2>
                    <div className="flex justify-between gap-5">
                        <p className="font-medium flex-1">Title</p>
                        <span className="flex-1">:</span>
                        <p className="flex-1">{project.title}</p>
                    </div>
                    <div className="flex justify-between gap-5">
                        <p className="font-medium flex-1">Description</p>
                        <span className="flex-1">:</span>
                        <p className="flex-1">{project.description}</p>
                    </div>
                    <div className="flex justify-between gap-5">
                        <p className="font-medium flex-1">Status</p>
                        <span className="flex-1">:</span>
                        <p className="flex-1">{project.status}</p>
                    </div>
                    <div className="flex justify-between gap-5">
                        <p className="font-medium flex-1">Due Date</p>
                        <span className="flex-1">:</span>
                        <p className="flex-1">{project.dueDate ? project.dueDate : 'No'}</p>
                    </div>
                    <div className="w-full flex justify-center items-center mt-5">
                    <button onClick={() => navigate(-1)} className="bg-green-500 px-2 py-1 rounded text-white hover:bg-green-300 transition-colors duration-200 cursor-pointer">Go Back</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ProjectDetails