import { Pressable, Text, View } from "react-native";
import Input from "../../../../components/input";
import SelectModal from "../../../../components/selectModal";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function MakeExercise(){
    // const { id } = useLocalSearchParams()
    const router = useRouter()
    const exerciseName = trainerRoutines(state => state.exerciseName);
    const updateInput = trainerRoutines(state => state.updateInput);
    const updateModal = trainerRoutines(state => state.updateModal);
    const updateExercises = trainerRoutines(state => state.updateExercises)
    const exerciseTypeModal = trainerRoutines(state => state.exerciseTypeModal);
    const exerciseType = trainerRoutines(state => state.exerciseType);
    const exerciseMins = trainerRoutines(state => state.exerciseMins)
    const exerciseSeries = trainerRoutines(state => state.exerciseSeries);
    const exerciseReps = trainerRoutines(state => state.exerciseReps);
    const exerciseWeight = trainerRoutines(state => state.exerciseWeight)
    const clearExerciseInputs = trainerRoutines(state => state.clearExerciseInputs);

    const data = [
        {label: 'Por tiempo'}, 
        {label: 'Por series, repeticiones y peso'}, 
        {label: 'Por series y repeticiones'}, 
        {label: 'Hasta el fallo muscular'},
    ];
    // console.log(exerciseType, 'exerciseType desde la consola');
    const handleClearExerciseInputs = () => {
        clearExerciseInputs()
    }

    const handleSaveExercise = () => {
        switch (exerciseType.label) {
            case 'Por tiempo': 
                updateExercises({
                    name: exerciseName,
                    type: exerciseType.label,
                    mins: exerciseMins
                });
                console.log('pinga')
                break;
            
            case 'Por series, repeticiones y peso': 
                updateExercises({
                    name: exerciseName,
                    type: exerciseType.label,
                    series: exerciseSeries,
                    reps: exerciseReps,
                    weight: exerciseWeight
                });
                break
            case 'Por series y repeticiones': 
                updateExercises({
                    name: exerciseName,
                    type: exerciseType.label,
                    series: exerciseSeries,
                    reps: exerciseReps
                });
                break;
            case 'Hasta el fallo muscular':
                updateExercises({
                    name: exerciseName,
                    type: exerciseType.label
                });
                break;
        }
        clearExerciseInputs();
        router.back()
    }
        
    return (
        <View className="flex-1 items-center gap-2">
            <Text>Crea un ejercicio para tu rutina</Text>
            <Input 
                label="Nombre del ejercicio"
                state={exerciseName}
                nameState="exerciseName"
                errors={null}
                inputMode="text"
                updateInput={updateInput}
                // aditionalStyles="w-[90%]"
            />
            <SelectModal 
                label="Tipo de ejercicio"
                state={exerciseType}
                stateName="exerciseType"
                modal={exerciseTypeModal}
                modalName="exerciseTypeModal"
                data={data}
                updateInput={updateInput}
                error={null}
                updateModal={updateModal}
            />
            {
                exerciseType.label === 'Por tiempo'?
                <Input
                    label="Minutos"
                    state={exerciseMins}
                    nameState="exerciseMins"
                    errors={null}
                    inputMode="numeric"
                    updateInput={updateInput}
                /> 
                : exerciseType.label === 'Por series, repeticiones y peso' || 
                  exerciseType.label === 'Por series y repeticiones'?
                <>
                    <Input
                        label="Series"
                        state={exerciseSeries}
                        nameState="exerciseSeries"
                        errors={null}
                        inputMode="numeric"
                        updateInput={updateInput}
                    /> 
                    <Input
                        label="Repeticiones"
                        state={exerciseReps}
                        nameState="exerciseReps"
                        errors={null}
                        inputMode="numeric"
                        updateInput={updateInput}
                    /> 
                </>
                : ''
            }   
            {
                exerciseType.label === 'Por series, repeticiones y peso'?
                <Input
                    label="Peso"
                    state={exerciseWeight}
                    nameState="exerciseWeight"
                    errors={null}
                    inputMode="numeric"
                    updateInput={updateInput}
                />: ''
            }
            <View className="w-full py-3 absolute bottom-0 flex-row gap-4 justify-around items-center">
                <Pressable className="bg-[#EC221F] p-2.5 rounded-lg" onPress={handleClearExerciseInputs}>
                    <Text className="text-center text-white">Limpiar</Text>
                </Pressable>
                <Pressable className="bg-[#14ae5c] p-2.5 rounded-lg" onPress={handleSaveExercise}>
                    <Text className="text-center text-white">Guardar ejercicio</Text>
                </Pressable>
            </View>
        </View>
    )
}
