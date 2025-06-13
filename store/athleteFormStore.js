import { create } from "zustand";

export const useAthleteFormStore = create((set) => ({
    age: '',
    weight: '',
    height: '',
    objective: '',
    activityLevel: '',

    updateInput: (name, value) => set(() => ({[name]: value})),
    clearInputs : () => set(() => ({
        age: '',
        weight: '',
        height: '',
        objective: '',
        activityLevel: false,
    }))
}))