import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import colors from "../config/colors";
import AppText from "./AppText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import useDeviceLanguage from "../hooks/useDeviceLanguge";

function PikerItems({ label, onPress }) {
  const deviceLanguage = useDeviceLanguage();

  return (
    <>
      <Pressable
        style={[
          styles.container,
          {
            flexDirection: deviceLanguage.startsWith("ar")
              ? "row"
              : "row-reverse",
          },
        ]}
        onPress={onPress}>
        <AppText style={styles.text}>{label} </AppText>
        <MaterialCommunityIcons color={colors.white} size={25} name="circle" />
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: colors.primary,
    padding: 15,
    margin: 2,
    borderRadius: 10,
  },
  text: {
    color: colors.white,
    flex: 1,
  },
});
export default PikerItems;
