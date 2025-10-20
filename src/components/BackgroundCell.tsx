import { View, StyleSheet } from "react-native";
import React from "react";
import {colors, MARGIN} from "../constants";
import {useCellSize} from "../hooks/useCellSize";

/**
 * Фоновая ячейка игрового поля
 */
export const BackgroundCell = () => {
  const cellWidth = useCellSize();

  return (
    <View style={[styles.container, { width: cellWidth, height: cellWidth }]} />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.tertiary,
    margin: MARGIN,
    borderRadius: 2,
  },
});