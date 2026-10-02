
import { View, Text, StyleSheet } from "react-native"
import { Pressable } from "react-native"
import { COLORS } from "../constants/colors"

export function ActionButtons({mlAdicional, funcAcrescimo, funcReset}) {

    let valueBtn1 = 100
    let valueBtn2 = 200
    let valueBtn3 = 350
    let valueBtn4 = 500

    return(
        <View style={styles.containerPressables}>
            <Text style={styles.title}>Adicionar Consumo:</Text>
            <View style={styles.containerPressablesAdd}>
                <Pressable onPress={() => funcAcrescimo(valueBtn1)} style={styles.pressableAdd}>
                    <Text style={styles.buttonsText}>+ {valueBtn1}ml</Text>
                </Pressable>
                <Pressable onPress={() => funcAcrescimo(valueBtn2)} style={styles.pressableAdd}>
                    <Text style={styles.buttonsText}>+ {valueBtn2}ml</Text>
                </Pressable>
                <Pressable onPress={() => funcAcrescimo(valueBtn3)} style={styles.pressableAdd}>
                    <Text style={styles.buttonsText}>+ {valueBtn3}ml</Text>
                </Pressable >
                <Pressable onPress={() => funcAcrescimo(valueBtn4)} style={styles.pressableAdd}>
                    <Text style={styles.buttonsText}>+ {valueBtn4}ml</Text>
                </Pressable>
            </View>
                <Pressable style={styles.pressableReset} onPress={() => funcReset()}>
                    <Text style={styles.buttonsText}>Reiniciar dia</Text>
                </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    containerPressables : {
        marginTop: 20,
        width: '100%',
        height: '25%',
        gap: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: COLORS.textMain,
        textAlign: 'start',
        width: '90%'
    },
    containerPressablesAdd: {
        flexDirection:'row', 
        width : '100%', 
        justifyContent: 'space-between'},

    buttonsText: {
        color: COLORS.background,
        fontSize: 15,
        fontWeight: 600,
    },

    pressableAdd: {
        cursor: 'pointer',
        backgroundColor: COLORS.primary,
        width: '23%',
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'

    },
    pressableReset: {
        backgroundColor: '#ff5d5d',
        width: '100%',
        height: 40,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',

    },
})