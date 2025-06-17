import { StyleSheet } from "react-native";
import React from "react";
import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/providers/AuthProviders";

const Layout = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/(auth)" />;
  }

  return (
    <Stack>
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen
        name="(modal)/settings"
        options={{
          presentation: "modal",
          headerTitle: "Settings",
          headerLargeTitle: true,
        }}
      />
    </Stack>
  );
};

export default Layout;

const styles = StyleSheet.create({});
