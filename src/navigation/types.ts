import type { NativeStackScreenProps } from "@react-navigation/native-stack";

/**
 * This is the navigation contract.
 * It defines all routes and the params they require.
 */
export type RootStackParamList = {
  Home: undefined;
  Details: { itemId: string; from: "home" | "deepLink" };
};

/**
 * Reusable screen props helper.
 *
 * Instead of writing:
 * NativeStackScreenProps<RootStackParamList, "Home">
 *
 * You can now write:
 * RootStackScreenProps<"Home">
 */
export type RootStackScreenProps<
  T extends keyof RootStackParamList
> = NativeStackScreenProps<RootStackParamList, T>;
