import { View, Text, StyleSheet, Button } from "react-native";
import type { RootStackScreenProps } from "navigation/types";
import { useDetailsScreen } from "./useDetailsScreen";

type Props = RootStackScreenProps<"Details">;

export function DetailsScreen(props: Props) {
  const { itemId, from, handleGoBack, handleGoHome } =
    useDetailsScreen(props);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details</Text>
      <Text>Item ID: {itemId}</Text>
      <Text>From: {from}</Text>

      <Button title="Go Back" onPress={handleGoBack} />
      <Button title="Go Home" onPress={handleGoHome} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 8 },
});
