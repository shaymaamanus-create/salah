import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import ListItem from "../components/ListItems";
import ShareImage from "../components/ShareImage";
import AppButton from "../components/AppButton";
import colors from "../config/colors";
import Toast from "react-native-root-toast";
import useDatabase from "../hooks/useDatabase";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import fonts from "../config/fonts";

function FortyNawawiDetailsScreen({ route, navigation }) {
  const deviceLanguage = useDeviceLanguage();

  const forty = route.params;
  const [isExpanded, setIsExpanded] = useState(false); // State to manage expanded text
  const { data: nextItem, request } = useDatabase("fortyNawawia");

  useEffect(() => {
    request("fortyNawawia");
  }, []);

  // Function to get truncated description
  const getTruncatedDescription = (description) => {
    const maxLength = 18 * 60; 
    return description.length > maxLength ? description.slice(0, maxLength) + "..." : description;
  };

  const descriptionLength = forty.description.length;


  const descriptionToShow = isExpanded ? forty.description : getTruncatedDescription(forty.description);

  return (
    <View style={{ flex: 1, padding: 18, backgroundColor: colors.white }}>
      <ScrollView>
        <View style={styles.container}>
          <ListItem
            descriptin={descriptionToShow}
            refrence={forty.reference}
            fonts={{
              textAlign: "center",
              fontSize: 14,
              marginTop: 15,
              color: colors.seprator,
              paddingHorizontal: 20,
              fontFamily: fonts.Medium,
            }}
            headers={{
              fontSize: 19,
              textAlign:'center',
              fontFamily: fonts.Medium,
            }}
            isExpanded={isExpanded}
            setIsExpanded={setIsExpanded} // Pass down state control for Show More/Show Less
          />
        </View>

        <View
          style={[
            styles.buttonContainer,
            {
              flexDirection: deviceLanguage.startsWith("ar") ? "row" : "row-reverse",
            },
          ]}
        >
          <AppButton
            onPress={() => {
              const previousHadith = nextItem.find(
                (hadith) =>
                  hadith.indexid === forty.indexid - 1 &&
                  forty.indexid > 0 &&
                  hadith.indexid > 0
              );
              if (previousHadith) {
                navigation.navigate("FortyNawawiDetailsScreen", previousHadith);
              }
            }}
            title={"السابق"}
            style={forty.indexid === 1 ? styles.buttonActive : styles.button}
            disabled={forty.indexid === 1}
          />

          <ShareImage
            shareComponent={"مشاركة"}
            descriptin={forty.description}
            refrence={forty.reference}
            font={{
              textAlign: "center",
              fontSize: 14,
              marginTop: 10,
              color: "#708090",
              paddingHorizontal: 15,
            }}
            header={{
              fontSize: 16,
              paddingVertical: 15,
              textAlign: "center",
              color: colors.black,
              fontFamily: fonts.Medium,
            }}
            descriptionLength={descriptionLength}
          />

          <AppButton
            onPress={() => {
              const nextHadith = nextItem.find(
                (hadith) =>
                  hadith.indexid === forty.indexid + 1 &&
                  forty.indexid <= 42 &&
                  hadith.indexid <= 42
              );
              if (nextHadith) {
                navigation.navigate("FortyNawawiDetailsScreen", nextHadith);
              } else if (forty.indexid === 42) {
                Toast.show("لقد أكملت الاربعون النووية", {
                  duration: Toast.durations.LONG,
                  position: Toast.positions.CENTER,
                  shadow: true,
                  animation: true,
                  hideOnPress: true,
                  delay: 10,
                });
              }
            }}
            title={"التالي"}
            style={forty.indexid === 42 ? styles.buttonActive : styles.button}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    
    
  },
  buttonActive: {
    backgroundColor: "gray",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonContainer: {
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    display: "flex",
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.secoundery,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default FortyNawawiDetailsScreen;
