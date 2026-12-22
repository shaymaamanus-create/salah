import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import {  Pressable } from "react-native";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import colors from "../config/colors";
import About from "../Screen/About";
import fonts from "../config/fonts";

const Stack = createNativeStackNavigator();

const AboutNavigator = () => {
  const deviceLanguage = useDeviceLanguage();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="About"
        component={About}
        options={({ navigation }) => ({
          title: "حول التطبيق",
                headerTitleAlign:'center',
          drawerLabel: "حول التطبيق",
          headerTitleStyle: {
            fontSize: 20,
            fontFamily: fonts.Medium,
        
          },
          headerRight: () => (
            <Pressable
              style={{
                display: "flex",
                flexDirection: deviceLanguage.startsWith("ar")
                  ? "row"
                  : "row-reverse",
                justifyContent: "center",
                alignItems: "center",
              }}
              onPress={() => {
                navigation.goBack();
              }}>
              <AntDesign name="right" size={24} color={colors.black} />
             
            </Pressable>
          ),

          navigationBarHidden: true,
          headerBackTitleVisible: false,
          headerBackVisible: false,
        })}
      />
    </Stack.Navigator>
  );
};

export default AboutNavigator;
