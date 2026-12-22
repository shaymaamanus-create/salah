import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { AntDesign } from "@expo/vector-icons";

import { Text, Pressable } from "react-native";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import Setting from "../Screen/Setting";
import fonts from "../config/fonts";

const Stack = createNativeStackNavigator();

const SettingNavigator = () => {
  const deviceLanguage = useDeviceLanguage();

  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitleVisible: false,
        headerBackVisible: false,
        navigationBarHidden: true,
      }}>
      <Stack.Screen
        name="SittingNavigator"
        component={Setting}
        options={({ navigation }) => ({
          title: "الضبط",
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

export default SettingNavigator;
