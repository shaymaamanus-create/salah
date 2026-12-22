import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { AntDesign } from "@expo/vector-icons";

import {  Pressable } from "react-native";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import fonts from "../config/fonts";
import NamesOfAllah from "../Screen/NamesOfAllah";

const Stack = createNativeStackNavigator();

const NameNavigator = () => {
  const deviceLanguage = useDeviceLanguage();

  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitleVisible: false,
        headerBackVisible: false,
        navigationBarHidden: true,
      }}>
      <Stack.Screen
        name="NameNavigator"
        component={NamesOfAllah}
        options={({ navigation }) => ({
          title: "أسماء الله الحسني",
headerTitleAlign:'center',
headerStyle:{
  fontFamily:fonts.Medium,
  fontSize:20
},
          headerRight: () => (
            <Pressable
          
              onPress={() => {
                navigation.goBack();
              }}>
              <AntDesign name="right" size={24} color="black" />
             </Pressable>
          ),
        })}
      />
    </Stack.Navigator>
  );
};

export default NameNavigator;
