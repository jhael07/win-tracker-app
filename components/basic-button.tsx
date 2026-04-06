import { tw } from "@/lib/tw-custom";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

export default function BasicButton(
  props: TouchableOpacityProps & { label?: string },
) {
  return (
    <TouchableOpacity
      {...props}
      style={tw.style(
        `bg-primary-600 rounded-lg h-16 w-full justify-center items-center gap-2 flex-row`,
      )}
    >
      {props.children}
      {props.label ? (
        <Text style={tw`text-white font-medium text-2xl`}>{props.label}</Text>
      ) : null}
    </TouchableOpacity>
  );
}
