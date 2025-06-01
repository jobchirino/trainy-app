import { create } from "zustand";

export const useTrainerFormStore = create((set) => ({
    idNumber: '',
    address: '',
    gymName: '',
    certificationImg: '',


    uploadImage: (value) => set(() => ({certificationImg: value})),
    updateInput: (name, value) => set(() => ({[name]: value})),
    clearInputs : () => set(() => ({
        idNumber: '',
        address: '',
        gymName: '',
        certificationImg: '',
    }))
}))