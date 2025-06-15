import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import React from "react";
import { Drawer } from "expo-router/drawer";
import { useNavigation } from "@react-navigation/native";
import colors from "@/constants/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerToggleButton,
} from "@react-navigation/drawer";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const { top, bottom } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: top, paddingBottom: bottom }}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 0 }}
      >
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={{ paddingHorizontal: 16 }}>
        <Link href="/(protected)/(modal)/settings" asChild>
          <TouchableOpacity style={styles.settingsContainer}>
            <Image
              source={require("@/assets/images/logo-dark.png")}
              style={{ width: 24, height: 24 }}
            />
            <Text style={{ fontSize: 16, fontWeight: "600", flex: 1 }}>
              Simon
            </Text>
            <Ionicons
              name="ellipsis-horizontal"
              size={24}
              color={colors.grey}
            />
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
};

const Layout = () => {
  const navigation = useNavigation();
  const dimensions = useWindowDimensions();

  return (
    <Drawer
      drawerContent={CustomDrawerContent}
      screenOptions={{
        headerLeft: () => <DrawerToggleButton tintColor={colors.grey} />,
        headerStyle: {
          backgroundColor: colors.light,
        },
        headerShadowVisible: false,
        drawerActiveBackgroundColor: colors.selected,
        drawerActiveTintColor: "#000",
        drawerInactiveTintColor: "#000",
        overlayColor: "rgba(0, 0, 0, 0.2)",
        drawerItemStyle: { borderRadius: 12 },
        drawerStyle: { width: dimensions.width * 0.86 },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Chat",
          drawerIcon: ({ color, size }) => (
            <Image
              source={require("@/assets/images/logo-dark.png")}
              style={{ width: size, height: size }}
            />
          ),
        }}
      />
    </Drawer>
  );
};

export default Layout;

const styles = StyleSheet.create({
  settingsContainer: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.input,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
