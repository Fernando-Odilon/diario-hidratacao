import { View, Text, StyleSheet } from "react-native"
import { useState } from "react"
import { COLORS } from "../constants/colors";


export function WaterProgress({aguaBebida, goal}) {
    let porcentagem = Math.round((aguaBebida / goal) * 100);
    return(
        <View style={styles.container}>
            <Text style={styles.title}>
               Você bebeu {aguaBebida}ml de água hoje.
            </Text>
            <Text style={styles.title}>
                Você atingiu {Math.min(porcentagem, 100)}% da meta.
            </Text>
            <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, {width: porcentagem + '%'}]} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: '60%',
        marginVertical: 30,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 20,

        
    },
    title: {
        fontSize: 20,
        color: COLORS.textMain,
    },
    progressBarContainer: {
        width: '90%',
        alignContent:'start',
        borderRadius: 10,
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: COLORS.primary,

    },
    progressBar: {
        backgroundColor: COLORS.secondary,
        height: 40,
        borderRadius: 10,

    }
})