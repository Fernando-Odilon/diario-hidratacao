import { View, Text, StyleSheet } from "react-native"
import { COLORS } from "../constants/colors"


export function Header({goal}) {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Diário de Hidratação</Text>
            <Text style={styles.subtitle}>Meta Diária: {goal}ml</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingTop: 30,
        gap: 30
    },
    title: {
        color: COLORS.primary,
        fontSize: 32,
    },
    subtitle: {
        borderColor: COLORS.secondary,
        borderStyle: 'solid',
        borderWidth: 3,
        fontSize: 20,
        fontWeight: 600,
        color: COLORS.textMain,
        borderRadius: 5,
        paddingHorizontal: 30,
        paddingVertical: 5
        
    },
})


