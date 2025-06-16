import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import React, { useState, useRef } from "react";
import MessageInput from "@/components/MessageInput";
import MessageIdeas from "@/components/MessageIdeas";
import { FlashList } from "@shopify/flash-list/src";
import ChatMessage from "@/components/ChatMessage";
import colors from "@/constants/colors";
import { useAuth } from "@/providers/AuthProviders";
import { supabase } from "@/lib/supabase";
import { fetch } from "expo/fetch";

const Page = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { session } = useAuth();

  const handleSendMessage = async (message: string) => {
    const userMessage = { id: Date.now(), role: "user", text: message };
    const botMessage = { id: Date.now() + 1, role: "bot", text: "" };
    setMessages((prev) => [...prev, userMessage, botMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/openai`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
            Accept: "text/event-stream",
          },
          body: JSON.stringify({ message }),
        }
      );

      if (!response.ok || !response.body) {
        throw new Error("Failed to connect to OpenAI stream.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let accumulatedText = "";
      let buffer = ""; // Buffer for incomplete chunks

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk; // Add new chunk to buffer

        // Split buffer into lines, keeping any incomplete line in the buffer
        const lines = buffer.split("\n");
        buffer = lines.pop() || ""; // Keep the last (potentially incomplete) line in buffer

        for (const line of lines) {
          if (line.trim() === "") continue;
          if (line === "data: [DONE]") return;

          if (line.startsWith("data: ")) {
            const data = line.slice(6).trim();

            try {
              const json = JSON.parse(data);
              const content = json.choices?.[0]?.delta?.content;

              if (content) {
                accumulatedText += content;
                setMessages((prev) => {
                  const newMessages = [...prev];
                  const last = newMessages[newMessages.length - 1];
                  if (last && last.role === "bot") {
                    last.text = accumulatedText;
                  }
                  return newMessages;
                });
              }
            } catch (err) {
              // Only log if it's not a partial chunk
              if (!data.includes("{")) {
                console.warn("Skipping malformed data:", data);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Stream error:", error);
      setMessages((prev) => {
        const newMessages = [...prev];
        const last = newMessages[newMessages.length - 1];
        if (last && last.role === "bot") {
          last.text =
            error instanceof Error
              ? error.message
              : "Sorry, I encountered an error.";
        }
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCard = (message: string) => {
    handleSendMessage(message);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <FlashList
          data={messages}
          renderItem={({ item }) => <ChatMessage message={item} />}
          estimatedItemSize={100}
          contentContainerStyle={{ paddingBottom: 150 }}
          keyboardDismissMode="on-drag"
        />
        {isLoading && (
          <View
            style={{
              position: "absolute",
              bottom: 100,
              left: 0,
              right: 0,
              alignItems: "center",
            }}
          >
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}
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
