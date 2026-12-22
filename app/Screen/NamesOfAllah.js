import React, {  useEffect } from "react";
import { View, StyleSheet } from "react-native";

import ListItem from "../components/ListItems";
import ShareImage from "../components/ShareImage";
import { FlashList } from "@shopify/flash-list";
import useDatabase from "../hooks/useDatabase";
import colors from "../config/colors";
import fonts from "../config/fonts";

function NamesOfAllah() {
  const { data: names, request } = useDatabase();

  useEffect(() => {
    request("namesOfAllah");
  }, []);

  return (
    <View style={styles.container}>
    <FlashList
      keyExtractor={(item) => item._id}
      data={names}
      renderItem={({ item }) => (
        <View style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
          <ListItem
            descriptin={item.name}
            refrence={item.description}
            fonts={{ fontSize: 19,fontFamily:fonts.Medium,color:colors.black }}
            headers={styles.header}
          />
      
            <ShareImage
              descriptin={item.name}
              refrence={item.description}
              shareComponent="مشاركة"
              font={{
                fontSize: 19,
                alignItems: "center",
                textAlign: "center",
                marginTop: 20,
                fontFamily:fonts.Medium,
                paddingHorizontal:20,
                color:colors.black,
              }}
              header={{ fontSize: 20, fontFamily:fonts.Medium,fontWeight: "bold", textAlign: "center",color:colors.black }}
              
            />
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor:colors.gray,marginTop:30 }} />}
          
          ListFooterComponent={() => <View style={{ marginBottom: 40 }}></View>}
          estimatedItemSize={200}
          />
          </View>
         

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  
    paddingHorizontal: 20,
    backgroundColor: colors.white,

 
  },

  
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 20,
    textAlign: "center",
    fontFamily:fonts.Medium,
  },

});
export default NamesOfAllah
