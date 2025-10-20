import { Text, StyleSheet, Pressable } from "react-native";
import React from "react";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import {colors, fonts, paddings} from "../constants";

interface GameOverScreenProps {
  onTryAgain: () => void;
}

export const GameOverScreen = ({ onTryAgain }: GameOverScreenProps) => {
  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={[StyleSheet.absoluteFill, styles.container]}
    >
      <Text style={styles.heading}>Game Over!</Text>

      <Pressable style={styles.button} onPress={onTryAgain}>
        <Text style={styles.btnText}>Start again</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: `${colors.primary}b4`,
    zIndex: 10,
  },
  heading: {
    fontFamily: fonts.bold,
    fontSize: 58,
    color: colors.white,
  },
  button: {
    padding: paddings.p8,
    paddingHorizontal: paddings.p12,
    borderRadius: 4,
    backgroundColor: colors.textPrimary,
    marginTop: 18,
  },
  btnText: {
    color: colors.white,
    fontFamily: fonts.regular,
    lineHeight: 16,
    fontWeight: "bold",
  },
});