import React, { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import colors from "../config/colors";
import AppText from "../components/AppText";

import { FlashList } from "@shopify/flash-list";
import useDatabase from "../hooks/useDatabase";
import fonts from "../config/fonts";
import useDeviceLanguage from "../hooks/useDeviceLanguge";

function FortyNawawi({ navigation }) {
  const { data: forty, request } = useDatabase();
  const deviceLanguage = useDeviceLanguage();


  useEffect(() => {
    request("fortyNawawia");
  }, []);

  return (
    <View style={styles.container}>
      <FlashList
        data={forty}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.item, { alignItems: deviceLanguage.startsWith("ar") ? "flex-start" : "flex-end" }]}
            onPress={() => {
              navigation.navigate("FortyNawawiDetailsScreen", item);
            }}>
            <AppText style={[styles.label,{alignItems: deviceLanguage.startsWith("ar") ? "flex-start" : "flex-end"}]}>{item.numbersofhadith}</AppText>
            <AppText style={[styles.name,{alignItems: deviceLanguage.startsWith("ar") ? "flex-start" : "flex-end"}]}>{item.nameofhadith}</AppText>
          </Pressable>
        )}
        estimatedItemSize={200}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    height: "100%",
    paddingVertical: 25,
    backgroundColor: colors.white,
  },
  item: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    margin: 7,
    backgroundColor: colors.primary,
    borderRadius: 5,
    display: "flex",
    
  },
  label: {
    color: colors.babyBlue,
    marginHorizontal: 10,
    fontFamily:fonts.Medium,
  },
  name: {
    color: colors.white,
    marginHorizontal: 10,
    fontFamily:fonts.Medium,
    marginTop:-7,

  },

});
export default FortyNawawi
