import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { tw } from "../lib/tw-custom";

export function BasicInput(props: TextInputProps & { label?: string }) {
  return (
    <View style={tw`gap-2 flex-1`}>
      {props.label ? (
        <Text style={tw`text-secondary-400 font-medium text-base`}>
          {props.label}
        </Text>
      ) : null}
      <TextInput
        {...props}
        style={tw.style(
          `px-4 py-3 rounded-lg text-xl bg-secondary-800 text-secondary-50`,
          props.editable === false
            ? "bg-secondary-800/60 text-secondary-400"
            : "",
          StyleSheet.flatten(props?.style) as any,
        )}
        placeholderTextColor={tw.color(
          props.editable === false ? `secondary-600` : "bg-secondary-400",
        )}
      />
    </View>
  );
}
