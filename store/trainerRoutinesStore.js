import { measure } from "react-native-reanimated";
import { create } from "zustand";

export const trainerRoutines = create((set) => ({
    makingRoutine: false,
    routineName: '',
    routineDescription: '',
    routines: [],
    exerciseData: [],
    exerciseDataFetch: [],
    makingExerciseList: false,
    exerciseName: '',
    exerciseType: '',
    weightType: '',
    timeType: '',
    exerciseMins: 0,
    exerciseSeries: 0,
    exerciseReps: 0,
    exerciseWeight: 0,
    isToMuscleFailure: false,
    exerciseTypeModal: false,
    weightTypeModal: false,
    timeTypeModal: false,
    errors:{},
    updateErrors: (key, value) => set((state) => ({
        errors: {
          ...state.errors, 
          [key]: value,    
        },
    })),
    updateModal: (name, value) => set(() => ({[name]: value})),
    updateRoutine: (value) => set((state) => ({routines: [...state.routines, value]})),
    updateExercises: (value) => set((state) => ({exerciseData: [...state.exerciseData, value]})),

    updateInput: (name, value) => set(() => ({[name]: value})),
    clearInputs: () => set(() => ({
        makingRoutine: false,
        routineName: '',
        routineDescription: '',
    })),

    clearExerciseInputs: () => set(() => ({
        exerciseName: '',
        exerciseType: '',
        exerciseMins: 0,
        exerciseSeries: 0,
        exerciseReps: 0,
        exerciseWeight: 0,
        isToMuscleFailure: false,
        weightType: '',
        timeType: ''
    }))


}))