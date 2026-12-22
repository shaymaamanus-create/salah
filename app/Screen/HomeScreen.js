import React from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  ScrollView,
  useWindowDimensions,
} from "react-native";

import colors from "../config/colors";
import AppButton from "../components/AppButton";
import Search from "../components/Search";
import RootNavigation from "../navigation/RootNavigation";
import DuaaContainer from "../components/DuaaContainer";
import useDeviceLanguage from "../hooks/useDeviceLanguge";

function HomeScreen({ navigation }) {
  const deviceLanguage = useDeviceLanguage();
  const { width } = useWindowDimensions();
  const cardWidth = (width - 30) / 2;
  const cardHeight = Math.max(135, Math.min(180, width * 0.42));
  const features = [
    {
      title: "أسماء الله الحسني",
      image: require("../assets/azkar.jpeg"),
      onPress: () => navigation.navigate("NamesOfAllah"),
    },
    {
      title: "الاذكار",
      image: require("../assets/names.jpeg"),
      onPress: () => RootNavigation.navigate("AzkarScreen"),
    },
    {
      title: "الاربعون النووية",
      image: require("../assets/forty.jpeg"),
      onPress: () => navigation.navigate("FortyNawawi"),
    },
    {
      title: "السبحة",
      image: require("../assets/sibha.jpeg"),
      onPress: () => navigation.navigate("SibhaScreen"),
    },
  ];

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={styles.duaaWrapper}>
        <DuaaContainer
          style={styles.duaaButton}
        />
      </View>

      <Search
        title="أبحث"
        editable={false}
        onPress={() => navigation.navigate("SearchScreen")}
      />

      <View
        style={[
          styles.buttonContainer,
          {
            flexDirection: deviceLanguage.startsWith("ar")
              ? "row"
              : "row-reverse",
          },
        ]}>
        {features.map((feature) => (
          <ImageBackground
            key={feature.title}
            source={feature.image}
            resizeMode="cover"
            imageStyle={styles.cardImage}
            style={[
              styles.button,
              { width: cardWidth, height: cardHeight },
            ]}>
            <View style={styles.cardOverlay} />
            <AppButton
              title={feature.title}
              onPress={feature.onPress}
              style={styles.cardButton}
            />
          </ImageBackground>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 10,
    paddingBottom: 24,
    width: "100%",
    minHeight: "100%",
  },
  duaaWrapper: {
    minHeight: 190,
  },
  duaaButton: {
    width: "100%",
    minHeight: 190,
    backgroundColor: colors.primary,
    padding: 20,
    borderRadius: 12,
    overflow: "hidden",
  },
  button: {
    marginVertical: 5,
    borderRadius: 12,
    overflow: "hidden",
  },
  cardImage: {
    borderRadius: 12,
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  cardButton: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 12,
  },
  buttonContainer: {
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
});
export default HomeScreen;
