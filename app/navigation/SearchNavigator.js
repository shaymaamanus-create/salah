// AppNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AzkarDetailsScreen from "../Screen/AzkarDetailsScreen";
import SearchScreen from "../Screen/SearchScreen";
import FortyNawawiDetailsScreen from "../Screen/FortyNawawiDetailsScreen";
import NamesOfAllah from "../Screen/NamesOfAllah";
import { Pressable, Text } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import colors from "../config/colors";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import fonts from "../config/fonts";

const Stack = createNativeStackNavigator();

const SearchNavigator = () => {
  const deviceLanguage = useDeviceLanguage();

  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitleVisible: false,
        headerBackVisible: false,
        navigationBarHidden: true,
      }}>
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={({ navigation, route }) => ({
          title: "البحث",
          headerTitleAlign: "center",
          headerTintColor:colors.white,
          headerStyle: { backgroundColor: colors.primary,fontFamily: fonts.Medium,fontSize: 20,color: colors.white },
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
              <AntDesign name="right" size={24} color="white" />
              
            </Pressable>
          ),
        
        })}
      />
      <Stack.Screen
        name="AzkarDetailsScreen"
        component={AzkarDetailsScreen}
        options={({ navigation, route }) => ({
          title: route?.params?.ziker?.name,
          headerTitleAlign:'center',
          headerStyle:{
fontFamily:fonts.Medium,
fontSize:20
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
        name="FortyNawawiDetailsScreen"
        component={FortyNawawiDetailsScreen}
        options={({ route, navigation }) => ({
          title: route.params.nameofhadith,
          headerTitleAlign:'center',
          headerStyle:{
fontFamily:fonts.Medium,
fontSize:20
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
        name="NamesOfAllah"
        component={NamesOfAllah}
        options={({ route, navigation }) => ({
          title: "أسماء الله الحسني",
          headerTitleAlign:'center',
          headerStyle:{
fontFamily:fonts.Medium,
fontSize:20          },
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
    </Stack.Navigator>
  );
};
export default SearchNavigator;
