import { createSlice } from "@reduxjs/toolkit";
import { Navigate } from "react-router";

const initialState = {
    users : localStorage.getItem("users") ? JSON.parse(localStorage.getItem("users")) : [],
    loggedUser : localStorage.getItem("loggedUser") ? JSON.parse(localStorage.getItem("loggedUser")) : null
};

const userSlice = createSlice({
    name : 'users',
    initialState,
    reducers : {
        addUser : (state, action) => {
            state.users = [...state.users, action.payload]
        },
        login : (state, action) => {
            state.loggedUser = action.payload;
            localStorage.setItem('loggedUser', action.payload);
        },
        logOut : (state) => {
            state.loggedUser = null;
            localStorage.removeItem("loggedUser");
        }
    }
});

export const {addUser, login, logOut} = userSlice.actions;
export default userSlice.reducer;