import { View, StyleSheet, TouchableOpacity, Pressable, Text } from "react-native";
import Counter from "./Counter";
import AppText from "./AppText";
import colors from "../config/colors";
import ShareImage from "./ShareImage";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import fonts from "../config/fonts";

function ListItem({ descriptin, refrence, times, number, headers, fonts, azkar, isExpanded, setIsExpanded }) {
  const deviceLanguage = useDeviceLanguage();

  return (
    <>
      <View style={styles.container}>
        <View>
          {times ? (
            <AppText style={[headers, { display: "flex" ,justifyContent:"center",alignItems:"center"}]}>
              {descriptin}{" "} ({times})
            </AppText>
          ) : descriptin.length > 960 && !isExpanded ? (
            <AppText style={[styles.text, headers]}>
              {descriptin}<Text style={styles.showMoreButton} onPress={() => setIsExpanded(true)}>المزيد</Text>
          
            </AppText>
          ) 
           : descriptin.length > 960 && isExpanded ? (
            <AppText style={[styles.text, headers]}>
              {descriptin}<Text style={styles.showMoreButton} onPress={() => setIsExpanded(false)}>أقل</Text>
          
            </AppText>
          ) : (
            <AppText style={[styles.text, headers]}>{descriptin}</AppText>
          )}
          
         
        
          
        
       
          {refrence && (
            <AppText style={[styles.refrence, fonts]}>{refrence}</AppText>
          )}
        </View>

        {/* Counter and Share Image */}
        {number !== 50000 && (
          <View
            style={[
              styles.sperator,
              {
                flexDirection: deviceLanguage.startsWith("ar") ? "row" : "row-reverse",
                marginTop: 0,
                marginBottom: 30,
              },
            ]}
          >
            {number && <Counter number={number} />}
            {azkar && (
              <ShareImage
                descriptin={descriptin}
                refrence={refrence}
                header={headers}
                font={fonts}
              />
            )}
          </View>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },


  showMoreButton: {
    fontSize: 21,
    color: colors.black, // Change color as per design
    fontWeight: "bold",
    textAlign: "center",

  },
});

export default ListItem
