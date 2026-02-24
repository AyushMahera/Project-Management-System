
import { Navigate } from "react-router";

const ProtectedRoutes = ({children}) => {
    const loggedUser = Number(localStorage.getItem('loggedUser'));

    if(!loggedUser){
        Navigate({to : '/login'})
    }else{
        return children;
    }


}

export default ProtectedRoutes