import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../Screen/HomeScreen";
import { Image } from "react-native";
import colors from "../config/colors";
import { View, Text } from "react-native";
import AzkarNavigator from "./AzkarNavigator";
import SibhaNavigator from "./SibhaNavigator";
import FortyNawawiNavigator from "./FortyNavigatior";
import SettingNavigator from "./SettingNavigator";
import AboutNavigator from "./AboutNavigator";
import FeedBackNavigator from "./FeedBackNavigator";
import useDeviceLanguage from "../hooks/useDeviceLanguge";
import { DrawerActions } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import NameNavigator from "./NamesNavigator";

const Drawer = createDrawerNavigator();

const Sepratoress = () => {
  return <View></View>;
};

const MenuNavigator = () => {
  const CustomDrawerHeader = ({ navigation, deviceLanguage }) => {
    const handleMenuPress = () => {
      navigation.dispatch(DrawerActions.toggleDrawer());
    };

    const renderDrawerIcon = () => {
      return (
        <View
          style={{
            flexDirection: deviceLanguage.startsWith("ar")
              ? "row-reverse"
              : "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginHorizontal: 10,
            marginTop: 5,
            height:70,
          }}>
          <Feather
            name="menu"
            size={30}
            color={colors.primary}
            onPress={handleMenuPress}
          />
          <Image
            style={{ width: 70, height: 90,marginRight:-8}}
            source={require("../assets/adaptive-icon.png")}
          />
        </View>
      );
    };

    return renderDrawerIcon();
  };

  const deviceLanguage = useDeviceLanguage();

  return (
    <Drawer.Navigator
      screenOptions={{
        drawerType: "front",
        drawerStyle: {
          width: "80%",
          paddingTop: 50,
        },

    
        navigationBarHidden: true,

        headerBackTitleVisible: false,
        headerBackVisible: false,
  
    
        drawerPosition: deviceLanguage?.startsWith("ar") ? "left" : "left",
      }}>
      <Drawer.Group
        screenOptions={{
          drawerItemStyle: {
            backgroundColor: colors.primary,
            paddingVertical: 12,
            marginVertical:5
          },
          drawerLabelStyle: {
            color: colors.white,
            fontSize: 17,
          fontWeight:'600',
          paddingVertical:0,
          marginVertical:0
          },
        }}>
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            header: () => (
              <CustomDrawerHeader
                navigation={navigation}
                deviceLanguage={deviceLanguage}
              />
            ),

            drawerLabel: "الصفحة الرئيسية",
            title: "",
          })}
        />

        <Drawer.Screen
          name="AzkarNav"
          component={AzkarNavigator}
          options={() => ({
            headerShown: false,
            title: "",
            drawerLabel: "الاذكار",
          })}
        />
        <Drawer.Screen
          name="NamesNav"
          component={NameNavigator}
          options={() => ({
            headerShown: false,
            title: "",
            drawerLabel: "أسماء الله الحسني",
          })}
        />
        <Drawer.Screen
          name="Sibha"
          component={SibhaNavigator}
          options={() => ({
            title: "",
            drawerLabel: "السبحة",
            headerShown: false,
          })}
        />
        <Drawer.Screen
          name="FortyNawawia"
          component={FortyNawawiNavigator}
          options={() => ({
            title: "",
            drawerLabel: "الاربعون النووية",
            headerShown: false,
          })}
        />
      </Drawer.Group>
      <Drawer.Screen
        name="Separator"
        component={Sepratoress}
        
        options={{
          drawerLabel: () => null,
          drawerItemStyle: {
            marginTop: 20,
            marginBottom: 20,
            height: 1,
            backgroundColor: "gray",
          },
        }}
      />
      <Drawer.Group
          screenOptions={{
            drawerItemStyle: {
              backgroundColor: colors.primary,
              paddingVertical: 12,
              marginVertical:5
            },
            drawerLabelStyle: {
              color: colors.white,
              fontSize: 17,
            fontWeight:'600',
            paddingVertical:0,
            marginVertical:0
            },
          }}>
        <Drawer.Screen
          name="setting"
          component={SettingNavigator}
          options={() => ({
            title: "",
            drawerLabel: "الضبط",
            headerShown: false,
          })}
        />
        <Drawer.Screen
          name="Abouts"
          component={AboutNavigator}
          options={() => ({
            title: "",

            drawerLabel: "حول التطبيق",
            headerShown: false,
          })}
        />
        {/* <Drawer.Screen
          name="ra"
          component={Rate}
          options={() => ({
            title: "",
            drawerLabel: "قيم التطبيق",
          })}
        /> */}
        <Drawer.Screen
          name="feedback"
          component={FeedBackNavigator}
          options={() => ({
            title: "",
            drawerLabel: "تواصل معنا",
            headerShown: false,
          })}
        />
      </Drawer.Group>
    </Drawer.Navigator>
  );
};

export default MenuNavigator;
