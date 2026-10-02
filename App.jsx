import { View, Text, StyleSheet, StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "./src/components/Header";
import { WaterProgress } from "./src/components/WaterProgress";
import { useState } from "react";
import { ActionButtons } from "./src/components/ActionButtons";
import { AjustarMeta } from "./src/components/AjustarMeta";
import { Hint } from "./src/components/Hint";
import { COLORS } from "./src/constants/colors";


export default function App() {

  const [acrescimo, setAcrescimo] = useState(0);
  const [goal, setGoal] = useState(2000)

  const functioDefGoal = (acrescimoMeta) => {
    setGoal(goal + acrescimoMeta)
    console.log(goal)
  }

  const functionAcrescimo = (acrescimoAdicional) => {
      setAcrescimo(acrescimoAdicional + acrescimo)
  }
  const functionReset = () => {
    setAcrescimo(0)
  }

  return (
   
    <SafeAreaProvider style={styles.container}> 
      <SafeAreaView>
        <StatusBar barStyle={"auto"}/>
          <View style={styles.content}>
            <Header goal={goal}/>
            <AjustarMeta defGoal={functioDefGoal} goal={goal}/>
            <WaterProgress aguaBebida={acrescimo} goal={goal} />
            <ActionButtons funcAcrescimo={functionAcrescimo} funcReset={functionReset} />
            <Hint/>
          </View>
      </SafeAreaView>
    </SafeAreaProvider>

  
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
});

