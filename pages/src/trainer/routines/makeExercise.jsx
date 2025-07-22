import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from "react-native";
import Input from "../../../../components/input";
import SelectModal from "../../../../components/selectModal";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import { showMessage } from "react-native-flash-message";

export default function MakeExercise(){
    // const { id } = useLocalSearchParams()
    const router = useRouter()
    const exerciseName        = trainerRoutines(state => state.exerciseName);
    const updateInput         = trainerRoutines(state => state.updateInput);
    const updateModal         = trainerRoutines(state => state.updateModal);
    const updateExercises     = trainerRoutines(state => state.updateExercises)
    const exerciseTypeModal   = trainerRoutines(state => state.exerciseTypeModal);
    const exerciseType        = trainerRoutines(state => state.exerciseType);
    const weightType          = trainerRoutines(state => state.weightType);
    const weightTypeModal     = trainerRoutines(state => state.weightTypeModal);
    const timeType            = trainerRoutines(state => state.timeType);
    const timeTypeModal       = trainerRoutines(state => state.timeTypeModal);
    const exerciseMins        = trainerRoutines(state => state.exerciseMins)
    const exerciseSeries      = trainerRoutines(state => state.exerciseSeries);
    const exerciseReps        = trainerRoutines(state => state.exerciseReps);
    const exerciseWeight      = trainerRoutines(state => state.exerciseWeight)
    const isToMuscleFailure   = trainerRoutines(state => state.isToMuscleFailure);
    const clearExerciseInputs = trainerRoutines(state => state.clearExerciseInputs);
    const updateErrors        = trainerRoutines(state => state.updateErrors);
    const errors              = trainerRoutines(state => state.errors);
    

    const dataType = [
        {label: 'Por tiempo'}, 
        {label: 'Por series y repeticiones'}
    ];

    const weightData = [
        {label: 'Kilogramos'},
        {label: 'Libras'}
    ];

    const timeData = [
        {label: 'Minutos'},
        {label: 'Segundos'}
    ];

    const handleClearExerciseInputs = () => {
        clearExerciseInputs()
        updateInput('errors', {})
    }
    
    const handleSaveExercise = () => {
        const nameTrimmed = exerciseName.trim();
        if(nameTrimmed.length === 0){
            updateErrors('name', 'El nombre del ejercicio no puede estar vacío') 
            return
        }else{
            updateErrors('name', '')
        } 
        if(!exerciseType && !isToMuscleFailure){
            updateErrors('noType', 'Debe seleccionar un tipo de ejercicio o marcar "Hasta el fallo muscular"')
            return
        }
        if(weightType && !exerciseWeight){
            updateErrors('weight', 'Si indico un tipo de unidad de peso, debe indicar un peso')
            return
        }
        if(exerciseWeight && !weightType){
            updateErrors('weightType', 'Si indicará algún peso, debe seleccionar una unidad de peso')
            return
        }
        if(exerciseType.label === 'Por tiempo' && !timeType){
            updateErrors('timeType', 'Debe seleccionar una unidad de tiempo')
            return
        }
        if(exerciseType.label === 'Por tiempo' && exerciseMins <= 0){
            updateErrors('mins', 'Debe indicar un tiempo mayor a 0')
            return
        }
        if(exerciseType.label === 'Por series y repeticiones' && exerciseSeries <= 0){
            updateErrors('series', 'Debe indicar un número de series mayor a 0')
            return
        }
        if(exerciseType.label === 'Por series y repeticiones' && exerciseReps <= 0 && !isToMuscleFailure){
            updateErrors('reps', 'Debe indicar un número de repeticiones mayor a 0 o marcar "Hasta el fallo muscular"')
            return
        }
        // alert('Ejercicio guardado correctamente')
        updateExercises({
            exercise_name:        nameTrimmed,
            exercise_type:        exerciseType.label,
            time_type:            timeType.label,
            exercise_time:        exerciseMins,
            exercise_series:      exerciseSeries,
            exercise_reps:        exerciseReps,
            weight_type:          weightType.label,
            exercise_weight:      exerciseWeight,
            is_to_muscle_failure: isToMuscleFailure,
            id:                   Math.random().toString(36).substring(7)
        })
        updateInput('errors', {})
        router.back()
        clearExerciseInputs()
        
    }
    return (
        <View className="flex-1">
            <ScrollView style={{maxHeight: '55%'}} contentContainerStyle={{alignItems: 'center', gap: 10}}>
                <Text>Crea un ejercicio para tu rutina</Text>
                <Input 
                    label="Nombre del ejercicio"
                    state={exerciseName}
                    nameState="exerciseName"
                    errors={errors.name}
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
                    data={dataType}
                    updateInput={updateInput}
                    error={errors.noType}
                    updateModal={updateModal}
                />
                <SelectModal 
                    label="Unidad de peso"
                    state={weightType}
                    stateName="weightType"
                    modal={weightTypeModal}
                    modalName="weightTypeModal"
                    data={weightData}
                    updateInput={updateInput}
                    error={errors.weightType}
                    updateModal={updateModal}
                />
                {
                    exerciseType.label === 'Por tiempo'?
                    <>
                        <SelectModal 
                            label="Unidad de tiempo"
                            state={timeType}
                            stateName="timeType"
                            modal={timeTypeModal}
                            modalName="timeTypeModal"
                            data={timeData}
                            updateInput={updateInput}
                            error={errors.timeType}
                            updateModal={updateModal}
                        /> 
                        <Input
                            label="Tiempo"
                            state={exerciseMins}
                            nameState="exerciseMins"
                            errors={errors.mins}
                            inputMode="numeric"
                            updateInput={updateInput}
                        />
                    </>
                    : exerciseType.label === 'Por series y repeticiones'?
                    <>
                        <Input
                            label="Series"
                            state={exerciseSeries}
                            nameState="exerciseSeries"
                            errors={errors.series}
                            inputMode="numeric"
                            updateInput={updateInput}
                        /> 
                        <Input
                            label="Repeticiones"
                            state={exerciseReps}
                            nameState="exerciseReps"
                            errors={errors.reps}
                            inputMode="numeric"
                            updateInput={updateInput}
                            readOnly={isToMuscleFailure}
                        /> 
                    </>
                    : ''
            }   
                <Input
                    label="Peso"
                    state={exerciseWeight}
                    nameState="exerciseWeight"
                    errors={errors.weight}
                    inputMode="numeric"
                    updateInput={updateInput}
                />

                {
                    exerciseType.label != 'Por tiempo'?
                    <AdvancedCheckbox 
                        label="Hasta el fallo muscular"
                        value={isToMuscleFailure}
                        onValueChange={() => {
                            updateInput('isToMuscleFailure', !isToMuscleFailure)
                            updateInput('exerciseReps', 0)
                        }}
                        containerStyle={{alignSelf: 'start', paddingLeft: 24, paddingTop: 10}}
                    />: ''

                }


                
            </ScrollView>
            <View className="w-full py-3 flex-row gap-4 justify-around items-center">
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
