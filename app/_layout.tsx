import { tw } from "@/lib/tw-custom";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { RootSiblingParent } from "react-native-root-siblings";

SystemUI.setBackgroundColorAsync(tw.color(`secondary-900`) ?? "black");

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    InknutAntiqua: require("../assets/fonts/InknutAntiqua-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }
  return (
    <KeyboardProvider>
      <RootSiblingParent>
        <GestureHandlerRootView>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="storybook" />
          </Stack>
        </GestureHandlerRootView>
      </RootSiblingParent>
    </KeyboardProvider>
  );
}
