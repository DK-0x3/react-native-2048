import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
    Easing,
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from "react-native-reanimated";

type Props = {
    top: number;      // абсолютные пиксели внутри Board
    left: number;     // абсолютные пиксели внутри Board
    value: number;    // сколько очков показать (+value)
};

const DURATION = 600;

/**
 * Элемент анимации прибавления очков (+32, +64, ...)
 */
export const FloatingScore = ({ top, left, value }: Props) => {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(0);
    const scale = useSharedValue(0.9);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 120 });
        translateY.value = withTiming(-24, { duration: DURATION, easing: Easing.out(Easing.cubic) });
        scale.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.quad) });

        // исчезновение к концу
        setTimeout(() => {
            opacity.value = withTiming(0, { duration: 180 });
        }, DURATION - 180);
    }, []);

    const aStyle = useAnimatedStyle(() => ({
        position: "absolute",
        top,
        left,
        transform: [{ translateY: translateY.value }, { scale: scale.value }],
        opacity: opacity.value,
    }));

    return (
        <Animated.View style={[styles.container, aStyle]}>
            <Text style={styles.text}>{`+${value}`}</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
        backgroundColor: "rgba(0,0,0,0.35)",
    },
    text: {
        color: "#f3e7c9",
        fontWeight: "800",
        fontSize: 16,
        textShadowColor: "rgba(0,0,0,0.35)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
});