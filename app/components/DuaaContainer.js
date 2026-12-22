import React, { useEffect, useState } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  View,
  StyleSheet,
  Modal,
  Text,
  Pressable,
} from "react-native";
import useDatabase from "../hooks/useDatabase";
import colors from "../config/colors";
import fonts from "../config/fonts.js";

function DuaaContainer({ style, handleOutside }) {
  const { data, request } = useDatabase();
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    request("duaa");
  }, []);

  useEffect(() => {
    // Update the current item index every hour
    const interval = setInterval(() => {
      setCurrentItemIndex((prevIndex) => (prevIndex + 1) % data.length);
    }, 24 * 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [data]);

  const maxCharacters = 350; // Set your desired maximum number of characters

  const firstCharacters =
    data[currentItemIndex]?.text?.slice(0, maxCharacters)  || "";
   const refrancetext= data[currentItemIndex]?.reference?.slice(0,maxCharacters) || "";
   const fullText= firstCharacters +refrancetext;
  const remainingCharacters =
    data[currentItemIndex]?.text?.slice(maxCharacters) || "";

  return (
    <View
      style={[
        style,
        {
          flexDirection: "row",
          alignContent: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          alignItems: "center",
        },
      ]}>

{fullText.length > maxCharacters ? 
      <Text style={styles.container}>
        {firstCharacters} 
       
        {remainingCharacters.length > 0 && (
          <Text
            style={{ fontWeight: "bold" }}
            onPress={() => setModalVisible(true)}>
            {"... المزيد"}
          </Text>
        )}
      </Text> :  
      
      <View style={{flexDirection:'coloum'}}>
        <Text style={styles.container}>
      {firstCharacters} 
      </Text>
      <Text style={{ color:colors.lightGray,fontSize:15, alignSelf:'flex-start', fontFamily:fonts.Regular }}>
      {refrancetext}
      </Text>
      </View>
      }
      {remainingCharacters && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.modalView}>
            <Pressable
              onPress={() => setModalVisible(false)}
              style={styles.icon}>
              <MaterialCommunityIcons
                name="close-circle"
                color={colors.primary}
                size={35}
              />
            </Pressable>
            <View style={[styles.textContainer,{lexDirection:'coloum'}]}>
              <Text style={styles.text}>
                {data[currentItemIndex]?.text}
              </Text>
              <Text style={{ color:colors.lightGray,fontSize:15, alignSelf:'flex-start',marginTop:53 }}>
                {data[currentItemIndex]?.reference}
              </Text>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    fontSize: 19,
    color: colors.lightGray,
    backgroundColor: colors.primary,
    justifyContent: "center",
    fontFamily:fonts.Medium,

  },

  modalView: {
    justifyContent: "space-between",

    padding: 20,
    paddingHorizontal: 20,
    backgroundColor: colors.white,
    marginTop: 100,
    borderRadius: 20,
    paddingBottom: 20,
  },
  text: {
    fontSize: 18,
    marginTop: 20,
    color: colors.primary,
    textAlign: "right",
  },

  textContainer: {
    width: "100%",
    height: "95%",
    justifyContent: "center",
    paddingHorizontal: 1,
  },
});

export default DuaaContainer;
