import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import {  Pressable } from "react-native";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import FeedbackScreens from "../Screen/FeedbackScreen";
import fonts from "../config/fonts";

const Stack = createNativeStackNavigator();

const FeedBackNavigator = () => {
  const deviceLanguage = useDeviceLanguage();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="feed"
        component={FeedbackScreens}
        options={({ navigation }) => ({
          title: "تواصل معنا",
          headerTitleStyle:{
fontFamily:fonts.Medium,
fontSize:20,
          },
          headerTitleAlign: "center",

          headerRight: () => (
            <Pressable
              style={{
                display: "flex",
                flexDirection: deviceLanguage.startsWith("ar")
                  ? "row"
                  : "row-reverse",
                alignItems: "center",
              }}
              onPress={() => {
                navigation.goBack();
              }}>
              <AntDesign name="right" size={24} color="black" />
         
            </Pressable>
          ),
          headerBackTitleVisible: false,
          headerBackVisible: false,
          navigationBarHidden: true,
        })}
      />
    </Stack.Navigator>
  );
};

export default FeedBackNavigator;
