import { View, Text, KeyboardAvoidingView, Platform } from "react-native";
import React, { useState } from "react";
import MessageInput from "@/components/MessageInput";
import MessageIdeas from "@/components/MessageIdeas";

const Page = () => {
  const [messages, setMessages] = useState<any[]>([]);

  const handleSendMessage = (message: string) => {
    console.log(message);
  };

  const handleSelectCard = (message: string) => {
    console.log(message);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Text>Page</Text>
      </View>

      <KeyboardAvoidingView
        keyboardVerticalOffset={75}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
        }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {messages.length === 0 && (
          <MessageIdeas onSelectCard={handleSelectCard} />
        )}
        <MessageInput onShouldSendMessage={handleSendMessage} />
      </KeyboardAvoidingView>
    </View>
  );
};

export default Page;
