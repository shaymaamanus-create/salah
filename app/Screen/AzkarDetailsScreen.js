import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { ImageBackground } from "react-native";
import ListItem from "../components/ListItems";
import useDatabase from "../hooks/useDatabase";
import { FlashList } from "@shopify/flash-list";
import fonts from "../config/fonts";
import colors from "../config/colors";

function AzkarDetailsScreen({ route }) {
  const azkarParam = route.params?.azkar;
  const SearchPram = route.params?.ziker;

  const id = azkarParam ? azkarParam._id : SearchPram.hisAlmuslimId;
  const { data: AzkarData, request } = useDatabase();

  useEffect(() => {
    const conditions = "WHERE hisAlmuslimId = ? ORDER BY indexid";
    const parameters = [id];
    request("alazkar", conditions, parameters);
  }, [id]);

  return (
    <View
      style={styles.container}>
      <FlashList
        data={AzkarData}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ListItem
            key={item._id}
            descriptin={item.description}
            number={item.count}
            refrence={item.refrance}
            times={item.countnumber}
            headers={styles.main}
            fonts={styles.refrance}
            azkar={true}
          />
        )}

        estimatedItemSize={400}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor:colors.gray ,marginBottom:30}} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   paddingVertical: 20,
    paddingHorizontal: 25,
    backgroundColor:colors.white,
  },
  main: {
      fontSize: 20,
     fontFamily:fonts.Medium,
      textAlign: "center",
      marginBottom:15,
      color:colors.black,
  },
  refrance: {
    
      textAlign: "center",
      fontSize: 14,
      paddingHorizontal:5,
      color: colors.seprator,
      fontFamily:fonts.Medium,
      textAlign: "center",
      marginBottom:18,
lineHeight:24,
  },
});
export default AzkarDetailsScreen
