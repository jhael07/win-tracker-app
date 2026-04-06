import SignupForm from "@/features/auth/components/forms/signup-form";
import { tw } from "@/lib/tw-custom";
import { Stack } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  return (
    <SafeAreaView style={tw`flex-1`}>
      <Stack.Screen
        options={{
          statusBarStyle: "light",
          headerShown: true,
          contentStyle: tw`bg-secondary-900`,
          header: () => {
            return (
              <View
                style={tw`w-full h-12  items-center justify-center relative`}
              >
                <Text style={tw`text-primary-400 font-bold text-2xl`}>
                  Create An Account
                </Text>

                <View
                  style={tw`bg-primary-600 h-20 w-20 absolute -left-10 -top-12 rounded-full justify-center items-center`}
                >
                  <View style={tw`bg-secondary-900 h-10 w-10 rounded-full`} />
                </View>
              </View>
            );
          },
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={tw`flex-1 pb-1`}
        keyboardVerticalOffset={100}
      >
        <ScrollView keyboardShouldPersistTaps="handled">
          <View
            style={tw`my-3 border-t border-b border-secondary-800 p-4 py-6 justify-center items-center w-90 mx-auto`}
          >
            <Text
              style={tw.style(`text-primary-400 text-2xl text-center `, {
                fontFamily: "InknutAntiqua",
              })}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              Your Victories Deserve A Home.
            </Text>
          </View>
          <View style={tw`bg-secondary-900  px-4 pb-4  mt-6`}>
            <SignupForm onSubmit={(data) => {}} />
          </View>

          <View style={tw`gap-8 mt-8 justify-center items-center `}>
            <View
              style={tw`border-t border-b-0 border-l-0 border-r-0 border-t-secondary-700/30 w-11/12 self-center relative`}
            >
              <View
                style={tw` w-32  bg-secondary-900 absolute  -top-4 self-center justify-center items-center h-8  leading-0`}
              >
                <Text style={tw`text-secondary-500`}>Or Sign Up With</Text>
              </View>
            </View>

            <View style={tw`flex-row gap-x-4`}>
              <TouchableHighlight
                style={tw`bg-white rounded-full w-14 h-14 overflow-hidden justify-center items-center`}
              >
                <Image
                  source={{
                    uri: "https://assets.findstack.com/ib53z3xkcvv3madps5np4bo569fj",
                  }}
                  style={{ width: 40, height: 40 }}
                />
              </TouchableHighlight>

              <TouchableHighlight
                style={tw`bg-white rounded-full w-14 h-14 overflow-hidden justify-center items-center`}
              >
                <Image
                  source={{
                    uri: "https://img.freepik.com/premium-vector/vector-facebook-social-media-icon-illustration_534308-21672.jpg?semt=ais_incoming&w=740&q=80",
                  }}
                  style={{ width: 72, height: 72 }}
                />
              </TouchableHighlight>
            </View>
          </View>

          <View style={tw`items-center justify-center mt-12 gap-x-2 flex-row`}>
            <Text style={tw`text-secondary-400`}>Have an account?</Text>
            <TouchableOpacity
              style={tw`bg-primary-800/30 px-1.5 py-0.2 rounded-[1]`}
            >
              <Text style={tw`text-secondary-50 text-sm`}>Sign in here</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <StatusBar backgroundColor={tw.color("secondary-900")} />
    </SafeAreaView>
  );
}
