import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./features/userSlice";
import projectsReducer from "./features/projectSlice";

export const store = configureStore({
    reducer : {
        users : usersReducer,
        projects : projectsReducer,
    }
})