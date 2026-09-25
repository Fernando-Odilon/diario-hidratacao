
import { View, Text, StyleSheet } from "react-native"
import { Pressable } from "react-native"
import { COLORS } from "../constants/colors"

export function ActionButtons({mlAdicional, funcAcrescimo, funcReset}) {

    let valueBtn1 = 200
    let valueBtn2 = 350
    let valueBtn3 = 500
    return(
        <View style={styles.containerPressables}>
            <Text>Adicionar Consumo:</Text>
            <View>
                <Pressable onPress={() => funcAcrescimo(valueBtn1)} style={styles.PressableAdd}>
                    <Text>+ 200ml</Text>
                </Pressable>
                <Pressable onPress={() => funcAcrescimo(valueBtn2)}>
                    <Text>+ {valueBtn2}ml</Text>
                </Pressable>
                <Pressable onPress={() => funcAcrescimo(valueBtn3)}>
                    <Text>+ {valueBtn3}ml</Text>
                </Pressable >
            </View>
                <Pressable onPress={() => funcReset()}>
                    <Text>Reiniciar dia</Text>
                </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    containerPressables : {
        width: '100%',
        height: '50%',
        gap: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: COLORS.primary,
    },
    containerPressablesAdd: {},

    buttonsText: {},

    PressableAdd: {
        backgroundColor: 'blue'
    },
    PressableReset: {},
})