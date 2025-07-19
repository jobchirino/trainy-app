import { axiosInstance } from "../../../../globalAxios";

export default function useFetchRoutines(
    routineName, routineDescription, exerciseName, 
    exerciseType, exerciseMins, exerciseSeries, 
    exerciseReps, exerciseWeight){

        axiosInstance.post('/api/routines', {
        routine_name: routineName,
        routine_description: routineDescription,
        exercises: [
            {
                name: exerciseName,
                type: exerciseType,
                mins: exerciseMins,
                series: exerciseSeries,
                reps: exerciseReps,
                weight: exerciseWeight,
                is_to_muscle_failure: false
            }
        ]
    })
}