import { Route, Routes } from "react-router";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/dashboard";
import Login from "./pages/login";
import ProtectedRoutes from "./components/ProtectedRoute";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";

export default function App(){
  return(
    <div>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
        <Route path="/projects" element={<ProtectedRoutes><Projects /></ProtectedRoutes>} />
        <Route path="/projects/:id" element={<ProtectedRoutes><ProjectDetails /></ProtectedRoutes>} />
      </Routes>
    </div>
  )
}