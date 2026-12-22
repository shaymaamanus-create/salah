import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import AzkarScreen from "../Screen/AzkarScreen";
import { AntDesign } from "@expo/vector-icons";

import AzkarDetailsScreen from "../Screen/AzkarDetailsScreen";
import {  Pressable } from "react-native";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import fonts from "../config/fonts";

const Stack = createNativeStackNavigator();

const AzkarNavigator = () => {
  const deviceLanguage = useDeviceLanguage();

  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitleVisible: false,
        headerBackVisible: false,
        navigationBarHidden: true,
      }}>
      <Stack.Screen
        name="Azkar"
        component={AzkarScreen}
        options={({ navigation }) => ({
          title: "الأذكار",
          headerTitleAlign: "center",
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
              }}
              onPress={() => {
                navigation.goBack();
              }}>
              <AntDesign name="right" size={24} color="black" />
            </Pressable>
          ),
        })}
      />
      <Stack.Screen
        name="AzkarDetailsScreen"
        component={AzkarDetailsScreen}
        options={({ navigation, route }) => {
          return {
         
            title:route.params?.azkar?.name,
                    headerTitleAlign: "center",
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
                 
                }}
                onPress={() => {
                  navigation.goBack();
                }}>
                <AntDesign name="right" size={24} color="black" />
                
              </Pressable>
            ),
          };
        }}
      />
    </Stack.Navigator>
  );
};

export default AzkarNavigator;
