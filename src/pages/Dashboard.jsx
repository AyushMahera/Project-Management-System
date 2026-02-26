import { useSelector } from "react-redux"
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router";
import { useMemo } from "react";
import { SelectFilteredProject } from "../redux/Selector";

const Dashboard = () => {
    const loggedUser = useSelector(state => state.users.loggedUser)
    const navigate = useNavigate();
    const projects = useSelector(SelectFilteredProject).filter(
        (user) => user.userId === loggedUser,
      );

    const totalProjects = useMemo(() => {
        return projects.length;
    },[projects]);

    const activeProjects = useMemo(() => {
        return projects.filter(val => val.status === 'active').length
    }, [projects]);
    const completedProjects = useMemo(() => {
        return projects.filter(val => val.status === 'completed').length
    }, [projects]);
    const overdueProjects = useMemo(() => {
        return projects.filter(val => val.status !== 'completed' && new Date(val.dueDate) < new Date()).length;
    }, [projects]);
    
    return(
        <div>
            <Navbar />
            <div className="h-[90vh] w-full p-5">
                <div className="h-full flex flex-col gap-3">
                    <div className="h-[50%] w-full flex gap-3 items-center">
                    <div onClick={() => navigate('/projects')} className="flex-1 border shadow-xl h-full rounded-2xl flex justify-center items-center flex-col hover:size-105 transition-all duration-200 cursor-pointer">
                        <h2 className="text-3xl font-medium mb-2">Total number of projects</h2>
                        <h3 className="text-2xl font-bold">{totalProjects}</h3>
                    </div>
                    <div onClick={() => navigate('/projects?status=active')} className="flex-1 border shadow-xl h-full rounded-2xl flex justify-center items-center flex-col hover:size-105 transition-all duration-200 cursor-pointer">
                        <h2 className="text-3xl font-medium mb-2">Number of active projects</h2>
                        <h3 className="text-2xl font-bold">{activeProjects}</h3>
                    </div>
                </div>
                <div className="h-[50%] w-full flex gap-3 items-center">
                    <div onClick={() => navigate('/projects?status=completed')} className="flex-1 border shadow-xl h-full rounded-2xl flex justify-center items-center flex-col hover:size-105 transition-all duration-200 cursor-pointer">
                        <h2 className="text-3xl font-medium mb-2">Number of completed projects</h2>
                        <h3 className="text-2xl font-bold">{completedProjects}</h3>
                    </div>
                    <div onClick={() => navigate('/projects?status=overdue')} className="flex-1 border shadow-xl h-full rounded-2xl flex justify-center items-center flex-col hover:size-105 transition-all duration-200 cursor-pointer">
                        <h2 className="text-3xl font-medium mb-2">Number of overdue projects</h2>
                        <h3 className="text-2xl font-bold">{overdueProjects}</h3>
                    </div>
                </div>
                </div>
                
            </div>
        </div>
    )
}

export default Dashboard