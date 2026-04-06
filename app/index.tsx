import { tw } from "@/lib/tw-custom";
import { router, useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { ActivityIndicator, View } from "react-native";

const index = () => {
  useFocusEffect(
    useCallback(() => {
      router.navigate("/auth/signup");
    }, []),
  );
  return (
    <View style={tw`flex-1 bg-secondary-900 items-center justify-center`}>
      <ActivityIndicator size="large" />
    </View>
  );
};

export default index;
