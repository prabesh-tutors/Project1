import { useCallback } from "react";
import type { RootStackScreenProps } from "navigation/types";

type Props = RootStackScreenProps<"Details">;

export function useDetailsScreen({ navigation, route }: Props) {
  const { itemId, from } = route.params;

  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleGoHome = useCallback(() => {
    navigation.popToTop();
  }, [navigation]);

  return {
    itemId,
    from,
    handleGoBack,
    handleGoHome,
  };
}
