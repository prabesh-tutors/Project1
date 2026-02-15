import { useCallback } from "react";
import type { RootStackScreenProps } from "navigation/types";

type Props = RootStackScreenProps<"Home">;

export function useHomeScreen({ navigation }: Props) {
  const handleGoToDetails = useCallback(() => {
    navigation.navigate("Details", {
      itemId: "abc123",
      from: "home",
    });
  }, [navigation]);

  return {
    handleGoToDetails,
  };
}
