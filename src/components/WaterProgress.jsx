import { View, Text, StyleSheet } from "react-native"
import { useState } from "react"


export function WaterProgress({aguaBebida, goal}) {
    let porcentagem = (aguaBebida / goal) * 100;
    return(
        <View style={styles.container}>
            <Text>
               Você bebeu {aguaBebida}ml de água hoje.
            </Text>
            <Text>
                Você atingiu {Math.min(porcentagem, 100)}% da meta.
            </Text>
            <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, {width: Math.min(porcentagem, 100)}]} />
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
        fontSize: 24
    },
    progressBarContainer: {
        width: '90%',
        alignContent:'start',
    },
    progressBar: {
        backgroundColor: 'blue',
        height: 40,
        borderRadius: 10,

    }
})