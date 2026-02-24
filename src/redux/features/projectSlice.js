import { createSlice } from "@reduxjs/toolkit";

const projectSlice = createSlice({
    name:'projects',
    initialState:{
        projects : localStorage.getItem("projects") ? JSON.parse(localStorage.getItem("projects")) : [],
        searchProject : '',
    },
    reducers : {
        createProject : (state, action) => {
            state.projects = [action.payload,...state.projects]
            
        },
        deleteProject : (state, action) => {
            state.projects = state.projects.filter(project => {
                return project.id !== action.payload
            })
        },
        editProject : (state, action) => {
            state.projects = state.projects.map(val => {
                return val.id === action.payload.id ? action.payload : val
            })
        },
        searchProjectField : (state, action) => {
            state.searchProject = action.payload
        }
    }
})

export const {createProject, deleteProject, editProject, searchProjectField} = projectSlice.actions;
export default projectSlice.reducer;