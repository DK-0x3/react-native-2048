import React, { useEffect, useMemo } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { BOARD_SIZE, BOARD_WIDTH_MULTIPLIER, colors, MARGIN } from "../constants";
import { useGameContext } from "./GameContext";
import { useCellSize } from "../hooks/useCellSize";
import { Direction } from "../types";
import { BackgroundCell } from "./BackgroundCell";
import { Cell } from "./Cell";
import { FloatingScore } from "./FloatingScore";
import { GameOverScreen } from "./GameOverScreen";

/**
 * Игровое поле 2048.
 * Отвечает за отрисовку сетки, плиток, свайпы и всплывающие очки.
 */
const Board = () => {
    const { width } = useWindowDimensions();
    const cellWidth = useCellSize();

    const { logBoard, board, move, startGame, gameOver, popups } = useGameContext();

    // Фоновые пустые ячейки (4x4)
    const backgroundCells = useMemo(
        () =>
            Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, i) => (
                <BackgroundCell key={i.toString()} />
            )),
        []
    );

    // Определение позиции плитки
    const getCellPosition = (x: number, y: number) => ({
        top: 2 * MARGIN + x * (cellWidth + 2 * MARGIN),
        left: 2 * MARGIN + y * (cellWidth + 2 * MARGIN),
    });

    // Свайп-жест
    const flingGesture = Gesture.Pan()
        .runOnJS(true)
        .onEnd((e) => {
            if (gameOver) return;

            const absX = Math.abs(e.translationX);
            const absY = Math.abs(e.translationY);

            const direction: Direction =
                absX < absY
                    ? e.translationY < 0
                        ? "up"
                        : "down"
                    : e.translationX < 0
                        ? "left"
                        : "right";

            move(direction);
        });

    // При пустом поле — новая игра
    useEffect(() => {
        if (board.length === 0) startGame();
    }, [board.length]);

    // Лог (только dev)
    useEffect(() => {
        if (__DEV__) logBoard();
    }, [board]);

    // Рендер плиток
    const cells = board.map(({ id, x, y, value }) => (
        <Cell key={id} x={x} y={y} value={value} />
    ));

    // Рендер всплывающих очков
    const popupViews = popups.map(({ id, x, y, points }) => {
        const pos = getCellPosition(x, y);
        return (
            <FloatingScore
                key={id}
                value={points}
                top={pos.top - 8}
                left={pos.left + cellWidth / 2 - 14}
            />
        );
    });

    return (
        <>
            {gameOver && <GameOverScreen onTryAgain={startGame} />}
            <GestureDetector gesture={flingGesture}>
                <View
                    style={[
                        styles.container,
                        {
                            width: width * BOARD_WIDTH_MULTIPLIER,
                            height: width * BOARD_WIDTH_MULTIPLIER,
                        },
                    ]}
                >
                    {backgroundCells}
                    {cells}
                    {popupViews}
                </View>
            </GestureDetector>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.secondary,
        alignSelf: "center",
        borderRadius: 6,
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        padding: MARGIN,
        position: "relative",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
    },
});

export default Board;
