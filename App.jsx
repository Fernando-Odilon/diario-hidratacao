import { View, Text, StyleSheet, StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "./src/components/Header";
import { WaterProgress } from "./src/components/WaterProgress";
import { useState } from "react";
import { ActionButtons } from "./src/components/ActionButtons";
// import { Color } from "react-native/types_generated/Libraries/Animated/AnimatedExports";


export default function App() {
  let GOAL = 2000
  const [acrescimo, setAcrescimo] = useState(0);

  const functionAcrescimo = (acrescimoAdicional) => {
      setAcrescimo(acrescimoAdicional + acrescimo)
  }
  const functionReset = () => {
    setAcrescimo(0)
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <StatusBar barStyle={"auto"}/>
          <View>
            <Header goal={GOAL}/>
            <WaterProgress aguaBebida={acrescimo} goal={GOAL} />
            <ActionButtons funcAcrescimo={functionAcrescimo} funcReset={functionReset} />
          </View>
      </SafeAreaView>
    </SafeAreaProvider>

  
  );
}


