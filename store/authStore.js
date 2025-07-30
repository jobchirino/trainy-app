import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

export const useAuthStore = create((set) => ({
    token: null,
    registerToken: null,
    logging: true,
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    isAthlete: false,
    isNutritionist: false,
    isTrainer: false,
    profileImage: '',
    seePassword: true,
    errors: {},
    dataUser: '',

    toggleSeePassword: () => set((state) => ({seePassword: !state.seePassword})), 
    toggleLogging:() => set((state) => ({logging: !state.logging})),
    updateInput: (name, value) => set(() => ({[name]: value})),
    updateLoading: (value) => set(() => ({loading: value})),
    updateToken: (value) => set(() => ({registerToken: value})),
    updateLoggin: (value) => set(() => ({logging: value})),
    updateErrors: (value) => set(() => ({errors: value})),
    updateDataUser: (value) => set(() => ({dataUser: value})),
    updateProfileUser: (value) => set((state) => ({
      dataUser: {
        ...state.dataUser,
        user:{
          ...state.dataUser.user,
          ...value
        }
      }
    })) ,
    clearInputs : () => set(() => ({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        isAthlete: false,
        isNutritionist: false,
        isTrainer: false,
        profileImage: '',
        errors: {}
    })),
    login: async (token) => {
      try {
        await AsyncStorage.setItem('token', token);
        set({ token: token });
      } catch (e) {
        console.error('Error al guardar el token en AsyncStorage:', e);
      }
    },

    logout: async () => {
      try {
        await AsyncStorage.removeItem('token');
        set({
            token: null,
            registerToken: null,
            logging: true,
            dataUser: ''
        });
      } catch (e) {
        console.error('Error al eliminar el token de AsyncStorage:', e);
      }
    }
}))