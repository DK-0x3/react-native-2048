import React, { useEffect, useRef } from "react";
import { Text, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  FadeIn,
  FadeOut,
} from "react-native-reanimated";
import {
  ANIMATION_DURATION,
  CELL_COLORS,
  CELL_NUMBER_COLORS,
  CELL_NUMBER_FONT_SIZE,
  fonts,
  MARGIN,
} from "../constants";
import { useCellSize } from "../hooks/useCellSize";

interface CellProps {
  /** Координата X клетки (номер строки) */
  x: number;
  /** Координата Y клетки (номер столбца) */
  y: number;
  /** Значение клетки (2, 4, 8, 16, …) */
  value: number;
}

/**
 * Компонент `Cell` представляет одну плитку игры 2048.
 * Управляет её позицией и анимацией при изменении значения.
 */
export const Cell: React.FC<CellProps> = ({ x, y, value }) => {
  const cellWidth = useCellSize();
  const prevValue = useRef(value);
  const scale = useSharedValue(1);
  const top = useSharedValue(0);
  const left = useSharedValue(0);

  /**
   * Вычисляет позицию клетки в пикселях относительно сетки.
   */
  const getCellPosition = (x: number, y: number) => ({
    top: 2 * MARGIN + x * (cellWidth + 2 * MARGIN),
    left: 2 * MARGIN + y * (cellWidth + 2 * MARGIN),
  });

  // Устанавливаем позицию при первом рендере и при изменении координат
  useEffect(() => {
    const { top: newTop, left: newLeft } = getCellPosition(x, y);
    top.value = withTiming(newTop, { duration: ANIMATION_DURATION });
    left.value = withTiming(newLeft, { duration: ANIMATION_DURATION });
  }, [x, y, cellWidth]);

  // Анимируем масштаб при изменении значения
  useEffect(() => {
    if (prevValue.current !== value) {
      scale.value = 1.1;
      scale.value = withTiming(1, { duration: ANIMATION_DURATION });
      prevValue.current = value;
    }
  }, [value]);

  const animatedStyle = useAnimatedStyle(() => ({
    top: top.value,
    left: left.value,
    transform: [{ scale: scale.value }],
  }));

  return (
      <Animated.View
          style={[
            styles.container,
            {
              width: cellWidth,
              height: cellWidth,
              backgroundColor: CELL_COLORS[value],
            },
            animatedStyle,
          ]}
          entering={FadeIn.duration(ANIMATION_DURATION)}
          exiting={FadeOut.duration(ANIMATION_DURATION)}
      >
        <Text
            style={{
              color: CELL_NUMBER_COLORS[value],
              fontSize: CELL_NUMBER_FONT_SIZE[value],
              fontFamily: fonts.bold,
              lineHeight: 1.25 * CELL_NUMBER_FONT_SIZE[value],
            }}
        >
          {value}
        </Text>
      </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
});
