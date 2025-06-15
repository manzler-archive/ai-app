import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import React from "react";
import colors from "@/constants/colors";

const MESSAGE_IDEAS = [
  {
    id: 1,
    title: "Hi there!",
    text: "Hello, how are you?",
  },
  {
    id: 2,
    title: "Weather",
    text: "Nice day today!",
  },
  {
    id: 3,
    title: "Greetings",
    text: "Good morning!",
  },
  {
    id: 4,
    title: "Help",
    text: "Can you help me?",
  },
];

const MessageIdeas = ({
  onSelectCard,
}: {
  onSelectCard: (message: string) => void;
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 20,
        gap: 16,
        paddingVertical: 10,
      }}
    >
      {MESSAGE_IDEAS.map((message, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => onSelectCard(message.text)}
        >
          <Text style={styles.title}>{message.title}</Text>
          <Text style={styles.text}>{message.text}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default MessageIdeas;

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: colors.input,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  text: {
    fontSize: 14,
  },
});
