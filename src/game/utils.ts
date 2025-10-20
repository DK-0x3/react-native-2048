import {BOARD_SIZE} from "../constants";

export const generateId = () => Math.floor(Math.random() * 1_000_000).toString();

export const getRandomPosition = () => ({
    x: Math.floor(Math.random() * BOARD_SIZE),
    y: Math.floor(Math.random() * BOARD_SIZE),
});