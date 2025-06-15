import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Redirect, router, Stack } from "expo-router";
import { useAuth } from "@/providers/AuthProviders";
import Ionicons from "@expo/vector-icons/build/Ionicons";

const Layout = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Redirect href="/(protected)/(drawer)" />;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="login"
        options={{
          presentation: "modal",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close-outline" size={28} color="black" />
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  );
};

export default Layout;

const styles = StyleSheet.create({});
