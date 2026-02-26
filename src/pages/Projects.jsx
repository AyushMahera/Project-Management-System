import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ProjectList from "../components/ProjectList";
import { SelectFilteredProject } from "../redux/Selector";
import { useEffect, useState } from "react";
import { searchProjectField } from "../redux/features/projectSlice";
import { useNavigate, useSearchParams } from "react-router";

const Projects = () => {
  const loggedUser = useSelector((state) => state.users.loggedUser);
  const projects = useSelector(SelectFilteredProject).filter(
    (user) => user.userId === loggedUser,
  );

  const [searchParam] = useSearchParams();
  console.log(searchParam.get('status'));

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(searchParam.get('status') || "");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const overDue = projects.filter(
    (val) => val.status !== "completed" && new Date(val.dueDate) < new Date(),
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(searchProjectField(search));
    }, 1000);

    return () => clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <div>
      <Navbar />
      <div className="h-[90vh] w-full">
        <div className="w-full flex items-center justify-between mb-2">
          <div>
            <button
              onClick={() => navigate("/")}
              className="ml-2 bg-green-500 px-2 py-1 rounded text-white hover:bg-green-300 transition-colors duration-200 cursor-pointer"
            >
              Go to home
            </button>
          </div>
          <div>
            <input
              type="search"
              name="search"
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Projects"
              className="px-2 py-1 mt-2 mr-2 border rounded"
            />
            <select
              name="filter"
              value={filter}
              id="filter"
              onChange={(e) => setFilter(e.target.value)}
              className="px-2 py-1 mt-2 mr-2 border rounded"
            >
              <option value="" hidden>
                Filter Projects
              </option>
              <option value="active">Status : Active</option>
              <option value="completed">Status : Completed</option>
              <option value="onHold">Status : On hold</option>
              <option value="overdue">Overdue Projects</option>
            </select>
            <button
              onClick={() => {
                setFilter("");
                setSearch("");
              }}
              className="bg-gray-500 py-1 px-2 mt-2 rounded mr-2 hover:bg-gray-300 text-white transition-colors duration-200 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        <div
          id="project-list"
          className="h-[83vh] w-full p-4 flex flex-col gap-3 overflow-scroll"
        >
          {filter === "overdue"
            ? overDue.map((val, idx) => <ProjectList key={idx} val={val} />)
            : projects
                .filter((val) => (filter ? val.status === filter : 1))
                .map((val, idx) => <ProjectList key={idx} val={val} />)}
        </div>
      </div>
    </div>
  );
};

export default Projects;
