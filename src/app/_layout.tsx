import { ThemeProvider } from "@/components/theme-provider";
import AC from "@bacons/apple-colors";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import Stack from "expo-router/stack";
import type { NativeStackNavigationOptions } from "@react-navigation/native-stack";

const AppleStackPreset: NativeStackNavigationOptions =
  process.env.EXPO_OS !== "ios"
    ? {}
    : isLiquidGlassAvailable()
    ? {
        headerTransparent: true,
        headerShadowVisible: false,
        headerLargeTitleShadowVisible: false,
        headerLargeStyle: {
          backgroundColor: "transparent",
        },
        headerTitleStyle: {
          color: AC.label as any,
        },
        headerBlurEffect: "none",
        headerBackButtonDisplayMode: "minimal",
      }
    : {
        headerTransparent: true,
        headerShadowVisible: true,
        headerLargeTitleShadowVisible: false,
        headerLargeStyle: {
          backgroundColor: "transparent",
        },
        headerBlurEffect: "systemChromeMaterial",
        headerBackButtonDisplayMode: "default",
      };

export default function Layout() {
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          ...AppleStackPreset,
          headerLargeTitle: true,
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Pokédex",
          }}
        />
        <Stack.Screen
          name="pokemon/[id]"
          options={{
            title: "",
            headerLargeTitle: false,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
