import { View, Text, StyleSheet } from "react-native"
import { useState } from "react"
import { COLORS } from "../constants/colors";


export function WaterProgress({aguaBebida, goal}) {
    let porcentagem = Math.round((aguaBebida / goal) * 100);
    return(
        <View style={styles.card}>
            <Text style={styles.consumedText}>
               Você bebeu {aguaBebida}ml de água hoje.
            </Text>
            <Text style={styles.percentageText}>
                Você atingiu {Math.min(porcentagem, 100)}% da meta.
            </Text>
            <View style={styles.progressBarBackground}>
                <View style={[styles.progressBarFill, {width: `${Math.min(porcentagem, 100)}%`}]} />
            </View>
    
            <Text style={goal - aguaBebida > 0 ? styles.percentageText : styles.messageText}>{goal - aguaBebida > 0 ? `Continue bebendo água para atingir a sua meta, faltam ${goal - aguaBebida}ml` : 'Parabéns você atingiu a meta diária!'}</Text>
        </View>
    )
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 20,
    alignSelf: 'center',
    width: '100%',
    alignItems: 'center',
    borderBottomColor: '#e6e6e6',
    borderStyle: 'solid',
    borderBottomWidth: 2,
    height: 210,
  },
  consumedText: {
    fontSize: 32,
    textAlign: 'center',
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  percentageText: {
    marginTop: 10,
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 16,
    textAlign: 'center'
  },
  messageText: {
    marginTop: 10,
    fontSize: 14,
    textAlign: 'center',
    color: '#4ee72f',
    marginBottom: 16,
  },
  progressBarBackground: {
    width: '100%',
    height: 12,
    backgroundColor: '#E0F2FE',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 6,
  },
  congratulations : {
  marginTop: 10,
    fontSize: 14,
    color: '#20e029',
    marginBottom: 16,
}
});