import BasicButton from "@/components/basic-button";
import { BasicInput } from "@/components/basic-input";
import { tw } from "@/lib/tw-custom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import Toast from "react-native-root-toast";
import { z } from "zod";
import { signUpFormSchema } from "../../schemas/auth-schemas";

type onSubmit = (data: z.infer<typeof signUpFormSchema>) => void;

export default function SignupForm({ onSubmit }: { onSubmit: onSubmit }) {
  const { control, handleSubmit } = useForm<z.infer<typeof signUpFormSchema>>({
    defaultValues: {
      name: "",
      lastname: "",
      password: "",
    },
    resolver: zodResolver(signUpFormSchema),
  });

  return (
    <View style={tw`gap-8 flex-1 `}>
      <View style={tw`flex-row gap-x-4   flex-1`}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => {
            return (
              <BasicInput
                placeholder="Name"
                value={field.value}
                onChangeText={field.onChange}
              />
            );
          }}
        />

        <Controller
          name="lastname"
          control={control}
          render={({ field }) => {
            return (
              <BasicInput
                placeholder="Lastname"
                value={field.value}
                onChangeText={field.onChange}
              />
            );
          }}
        />
      </View>

      <Controller
        name="email"
        control={control}
        render={({ field }) => {
          return (
            <BasicInput
              placeholder="Email"
              value={field.value}
              onChangeText={field.onChange}
              keyboardType="email-address"
            />
          );
        }}
      />
      <Controller
        name="username"
        control={control}
        render={({ field }) => {
          return (
            <BasicInput
              placeholder="Username"
              value={field.value}
              onChangeText={field.onChange}
              keyboardType="email-address"
            />
          );
        }}
      />
      <Controller
        name="password"
        control={control}
        render={({ field }) => {
          return (
            <BasicInput
              placeholder="Password"
              value={field.value}
              onChangeText={field.onChange}
              secureTextEntry={true}
            />
          );
        }}
      />

      <View style={tw`mt-4`}>
        <BasicButton
          label="Continue"
          onPress={handleSubmit(onSubmit, (err) => {
            console.log(err);

            Toast.show(Object.values(err)[0]?.message ?? "", {
              backgroundColor: tw.color("red-500"),
              opacity: 100,
              shadow: false,
            });
          })}
        />
      </View>
    </View>
  );
}
