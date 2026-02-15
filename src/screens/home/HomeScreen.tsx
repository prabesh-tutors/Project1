import { View, Text, StyleSheet, Button } from "react-native";
import type { RootStackScreenProps } from "navigation/types";
import { useHomeScreen } from "./useHomeScreen";

type Props = RootStackScreenProps<"Home">;

export function HomeScreen(props: Props) {
  const { handleGoToDetails } = useHomeScreen(props);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Button title="Go to Details" onPress={handleGoToDetails} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 8 },
});
