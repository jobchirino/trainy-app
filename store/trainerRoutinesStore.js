import { create } from "zustand";

export const trainerRoutines = create((set) => ({
    makingRoutine: false,
    routineName: '',
    routineDescription: '',
    routines: [],
    updateRoutine: (value) => set((state) => ({routines: [...state.routines, value]})),

    updateInput: (name, value) => set(() => ({[name]: value})),


}))