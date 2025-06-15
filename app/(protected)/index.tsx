import { Text, Button } from "react-native";
import React from "react";
import { supabase } from "@/lib/supabase";
import { SafeAreaView } from "react-native-safe-area-context";

const Page = () => {
  const logout = async () => {
    try {
      console.log("Logging out");
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  };

  return (
    <SafeAreaView>
      <Text>Pageeeeeeeeeeee</Text>
      <Button title="Logout" onPress={logout} />
    </SafeAreaView>
  );
};

export default Page;
