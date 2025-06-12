import AnimatedIntro from "@/components/AnimatedIntro";
import { View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <AnimatedIntro />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
