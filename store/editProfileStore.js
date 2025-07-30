import { create } from "zustand";

export const editProfileStore = create((set) => ({
    loading: false,
    name: '',
    password: '',
    confirmPassword: '',
    errors: '',

    updateInput: (name, value) => set(() => ({[name]: value})),
    clearInputs: () => set(() => ({
        password: '',
        confirmPassword: '',
        errors: ''
    }))
}))