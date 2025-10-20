import React from "react";
import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {useGameContext} from "./GameContext";

interface Props {
    style?: ViewStyle;
}

/**
 * Кнопка `NewGame`
 */
export const NewGameButton = ({ style }: Props) => {
    const { startGame } = useGameContext();

    return (
        <Pressable onPress={startGame} style={[style, styles.pressable]}>
            <LinearGradient
                colors={["#1b2026", "#12161b"]}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
            >
                <Text style={styles.text}>NEW GAME</Text>
            </LinearGradient>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    pressable: {
        borderRadius: 12,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 6,
        elevation: 6,
    },
    gradient: {
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 32,
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        color: "#767d85",
        fontSize: 18,
        fontWeight: "800",
        letterSpacing: 1,
        textTransform: "uppercase",
        textShadowColor: "rgba(0,0,0,0.35)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 1,
    },
});
