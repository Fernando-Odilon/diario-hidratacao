import { View, Text, StyleSheet } from "react-native"

import { Pressable } from "react-native"
import { COLORS } from "../constants/colors"

export function AjustarMeta({goal, defGoal}){
    return (
    <View style={styles.container}>
        <Text style={styles.title}>Ajustar Meta Diária:</Text>
        <View style={styles.containerInfo}>
            <Pressable style={styles.pressable} onPress={() => {defGoal(-250)}}><Text style={styles.textPressables}>-250ml</Text></Pressable>
            <Text style={styles.text}>{goal}ml</Text>
            <Pressable style={styles.pressable} onPress={() => {defGoal(250)}}><Text style={styles.textPressables}>+250ml</Text></Pressable>
        </View>
    </View>
    )
}

const styles = StyleSheet.create({
    container : {
        width : '100%',
        height: '13%',
        alignSelf: 'center',
        borderBottomColor: '#e6e6e6',
        borderStyle: 'solid',
        borderBottomWidth: 2,
        borderRadius: 10,
        marginBottom: 3,
        
    },
    title: {
        width:'100%',
        textAlign: 'center',
        color: COLORS.textMain
    },
    pressable : {
        paddingHorizontal: 13,
        paddingVertical: 8,
        borderRadius: 10,
        borderColor: COLORS.secondary,
        borderWidth: 1,
        borderStyle: 'solid',

    },
    textPressables : {
        color: COLORS.secondary,
        fontWeight: 700,
    },
    text : {
        color: COLORS.textMain,
        fontSize: 18,
        fontWeight: 700,
    },
    containerInfo : {
        paddingHorizontal: 5,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center'
    },
})