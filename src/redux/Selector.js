import { createSelector } from "@reduxjs/toolkit";

export const SelectFilteredProject = createSelector(
    (state) => state.projects.projects,
    (state) => state.projects.searchProject,
    (projects, searchProjects) => {
        if(!searchProjects.trim()) return projects

        const lower = searchProjects.toLowerCase()

        return projects.filter(val => {
            return val.title.toLowerCase().includes(lower)
        })
    }
)