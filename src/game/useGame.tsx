import { useCallback, useEffect, useState } from "react";
import { useForceRender } from "../hooks/useForceRender";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {BoardFilled, Direction, MergeEvent} from "../types";
import {gameEngine} from "./GameEngine";

/**
 * React-хук `useGame` инкапсулирует состояние и управление
 * логикой игры 2048. Управляет:
 * - состоянием поля (`Board`);
 * - счётом и рекордом;
 * - событиями слияний и попапами;
 * - состоянием "Game Over".
 *
 * @returns {{
 *  board: BoardCell[],
 *  move: (dir: Direction) => void,
 *  startGame: () => void,
 *  logBoard: () => void,
 *  gameOver: boolean,
 *  score: number,
 *  best: number,
 *  popups: MergeEvent[]
 * }}
 */
export const useGame = () => {
  const forceRender = useForceRender();

  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [popups, setPopups] = useState<MergeEvent[]>([]);

  // загрузка best
  useEffect(() => {
    AsyncStorage.getItem("bestScore").then((value) => {
      if (value) setBest(Number(value));
    });
  }, []);

  const memoizedMove = useCallback((direction: Direction) => {
    try {
      gameEngine.move(direction, (ev) => {
        // 1) копим очки
        setScore((prev) => {
          const next = prev + ev.points;
          if (next > best) {
            setBest(next);
            AsyncStorage.setItem("bestScore", String(next));
          }
          return next;
        });

        // 2) добавляем попап для анимации "+points"
        setPopups((prev) => [...prev, ev]);

        // 3) авто-удаление попапа через 650мс (синхронно с анимацией)
        setTimeout(() => {
          setPopups((prev) => prev.filter((p) => p.id !== ev.id));
        }, 650);
      });
    } catch (err) {
      if (err instanceof BoardFilled) {
        setGameOver(true);
      } else {
        console.error(err);
        throw err;
      }
    }
    forceRender();
  }, [best, setPopups]);

  const memoizedStartGame = useCallback(() => {
    gameEngine.startGame();
    setScore(0);
    setGameOver(false);
    setPopups([]);
    forceRender();
  }, []);

  return {
    board: gameEngine.getBoard(),
    move: memoizedMove,
    startGame: memoizedStartGame,
    logBoard: gameEngine.logBoard,
    gameOver,
    score,
    best,
    popups,
  };
};
