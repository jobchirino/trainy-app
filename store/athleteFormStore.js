import { create } from "zustand";

export const useAthleteFormStore = create((set) => ({
    age: '',
    weight: '',
    height: '',
    objective: '',
    activityLevel: '',
    objectiveModal: false,
    activityLevelModal: false,


    updateInput: (name, value) => set(() => ({[name]: value})),
    updateModal: (name, value) => set(() => ({[name]: value})),
    clearInputs : () => set(() => ({
        age: '',
        weight: '',
        height: '',
        objective: '',
        activityLevel: false,
    }))
}))