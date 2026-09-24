import { View, Text, StyleSheet, StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "./src/components/Header";
import { WaterProgress } from "./src/components/WaterProgress";
// import { Color } from "react-native/types_generated/Libraries/Animated/AnimatedExports";


export default function App() {
  let GOAL = 2000

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <StatusBar barStyle={"auto"}/>
          <View>
            <Header goal={GOAL}/>
            <WaterProgress aguaBebida={1450} goal={GOAL} />
          </View>
      </SafeAreaView>
    </SafeAreaProvider>

  
  );
}


