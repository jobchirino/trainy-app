import { create } from "zustand";

export const trainerListStore = create((set) => ({
    trainerList: [],
    loading: false,
    page: 1,
    hasMore: false,


    updateTrainers: (value) => set((state) => ({
        trainerList: 
        [...state.trainerList, 
        ...value.filter(
            v => !state.trainerList.some(t => t.id === v.id)
        )]
    })),
    updateInput: (name, value) => set(() => ({[name]: value})),
    updateContent: () => set((state) => ({
        page: state.page + 1
    }))

}))