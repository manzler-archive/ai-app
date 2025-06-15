import AuthProvider, { useAuth } from "@/providers/AuthProviders";
import { Slot, SplashScreen } from "expo-router";
import { useEffect } from "react";
import { useFonts } from "expo-font";

const RootLayout = () => {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
};

function RootLayoutNav() {
  const [loaded] = useFonts({
    Robotos: require("../assets/fonts/Roboto.ttf"),
  });
  const { isLoaded } = useAuth();

  useEffect(() => {
    if (loaded && isLoaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded, isLoaded]);

  return <Slot />;
}

export default RootLayout;
