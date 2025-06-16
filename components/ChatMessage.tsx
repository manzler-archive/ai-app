import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import colors from "@/constants/colors";

const ChatMessage = ({ message }: { message: any }) => {
  return (
    <View style={styles.container}>
      {message.role === "user" ? (
        <View style={styles.avatar}>
          <Image style={styles.avatarImage} />
        </View>
      ) : (
        <View style={styles.avatar}>
          <Image
            source={require("@/assets/images/logo-dark.png")}
            style={styles.avatarImage}
          />
        </View>
      )}

      <Text style={styles.text}>{message.text}</Text>
    </View>
  );
};

export default ChatMessage;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    marginHorizontal: 20,
    flexDirection: "row",
    gap: 10,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.light,
  },
  avatarImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  text: {
    flexShrink: 1,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "500",
  },
});
