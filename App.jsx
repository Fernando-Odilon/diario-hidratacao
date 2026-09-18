import { View, Text, StyleSheet, StatusBar } from "react-native";
import ActionButtons from "./src/components/ActionButtons";
import Header from "./src/components/Header";
import WaterProgress from "./src/components/WaterProgress";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { COLORS } from "./src/components/constants/colors";


export default function App() {
  const GOAL = 2000; // Meta diária em ml
  const [consumed, setConsumed] = useState(0);

  const handleAddWater = (amount) => {

  }

  const handleReset = () => {

  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgorund} />
          <View style={styles.content}></View>
      </SafeAreaView>
    </SafeAreaProvider>

  
  );
}

const styles = StyleSheet.create({});
