import { create } from "zustand";

export const useAuthStore = create((set) => ({
    token: false,
    logging: true,
    loading: false,
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    isAthlete: false,
    isNutritionist: false,
    isTrainer: false,
    seePassword: true,
    errors: {},
    dataUser: '',

    toggleSeePassword: () => set((state) => ({seePassword: !state.seePassword})), 
    toggleLogging:() => set((state) => ({logging: !state.logging})),
    updateInput: (name, value) => set(() => ({[name]: value})),
    updateLoading: (value) => set(() => ({loading: value})),
    updateToken: (value) => set(() => ({token: value})),
    updateLoggin: (value) => set(() => ({logging: value})),
    updateErrors: (value) => set(() => ({errors: value})),
    updateDataUser: (value) => set(() => ({dataUser: value})),
    clearInputs : () => set(() => ({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        isAthlete: false,
        isNutritionist: false,
        // isTrainer: false,
        errors: {}
    }))    
}))