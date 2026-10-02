import { View, Text, StyleSheet } from "react-native"
import { Pressable } from "react-native"
import { COLORS } from "../constants/colors"

export function Hint() {

    return(
        <View style={styles.container}>
            <Text style={styles.title}>💡</Text>
            <View style={styles.containerInfo}>
                <Text style={styles.subtitle}>Dica de Saúde</Text>
                <Text style={styles.text}>Beber água regularmente melhora a concentração, a digestão e mantém a sua energia alta ao longo do dia!</Text>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    padding: 2

  },
  containerInfo : {
    paddingHorizontal: 5,
    width: '90%',
    height: 80,
    flexWrap: 'wrap',
    flexDirection: 'row',
    paddingVertical: 10,

  },
  title: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMain,
    fontWeight: 800
  },
  text : {
    lineHeight: 16,
    fontSize: 13,
    color: COLORS.secondary,
    
  }
});
