import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { BlurView } from "expo-blur";
import Animated from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import colors from "@/constants/colors";
import * as ImagePicker from "expo-image-picker";

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

const MessageInput = ({
  onShouldSendMessage,
}: {
  onShouldSendMessage: (message: string) => void;
}) => {
  const [message, setMessage] = useState("");
  const { bottom } = useSafeAreaInsets();
  const expanded = useSharedValue(0);

  const handleExpand = () => {
    expanded.value = withTiming(1, { duration: 400 });
  };

  const handleCollapse = () => {
    expanded.value = withTiming(0, { duration: 400 });
  };

  const handleSend = () => {
    onShouldSendMessage(message);
    setMessage("");
  };

  const onChangeMessage = (text: string) => {
    handleCollapse();
    setMessage(text);
  };

  const expandedBtnStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      expanded.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP
    );
    const width = interpolate(
      expanded.value,
      [0, 1],
      [30, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      width,
    };
  });

  const btnContainerStyle = useAnimatedStyle(() => {
    const width = interpolate(
      expanded.value,
      [0, 1],
      [0, 70],
      Extrapolation.CLAMP
    );
    return {
      opacity: expanded.value,
      width,
    };
  });

  return (
    <BlurView
      intensity={90}
      tint="extraLight"
      style={{ paddingBottom: bottom }}
    >
      <View style={styles.row}>
        <AnimatedTouchableOpacity
          style={[styles.roundBtn, expandedBtnStyle]}
          onPress={handleExpand}
        >
          <Ionicons name="add" size={24} color={colors.grey} />
        </AnimatedTouchableOpacity>

        <Animated.View style={[styles.btnContainer, btnContainerStyle]}>
          <AnimatedTouchableOpacity
            style={styles.roundBtn}
            onPress={() =>
              ImagePicker.launchCameraAsync({
                mediaTypes: ["images"],
                allowsEditing: true,
              })
            }
          >
            <Ionicons name="camera-outline" size={24} color={colors.grey} />
          </AnimatedTouchableOpacity>

          <AnimatedTouchableOpacity
            style={styles.roundBtn}
            onPress={() =>
              ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                allowsEditing: true,
              })
            }
          >
            <Ionicons name="image-outline" size={24} color={colors.grey} />
          </AnimatedTouchableOpacity>
        </Animated.View>

        <TextInput
          autoFocus
          multiline
          style={styles.input}
          placeholder="Message"
          value={message}
          onChangeText={onChangeMessage}
          onFocus={handleCollapse}
        />

        {message.length > 0 ? (
          <AnimatedTouchableOpacity
            style={styles.roundBtn}
            onPress={handleSend}
          >
            <Ionicons
              name="arrow-up-circle-outline"
              size={24}
              color={colors.grey}
            />
          </AnimatedTouchableOpacity>
        ) : (
          <AnimatedTouchableOpacity style={styles.roundBtn}>
            <Ionicons name="mic" size={24} color={colors.grey} />
          </AnimatedTouchableOpacity>
        )}
      </View>
    </BlurView>
  );
};

export default MessageInput;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  roundBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.input,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.greyLight,
    backgroundColor: colors.light,
  },
  btnContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
