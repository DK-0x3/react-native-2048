import React, { createContext, useContext } from "react";
import {useGame} from "../game/useGame";

const GameContext = createContext<ReturnType<typeof useGame> | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const game = useGame();
    return <GameContext.Provider value={game}>{children}</GameContext.Provider>;
};

export const useGameContext = () => {
    const ctx = useContext(GameContext);
    if (!ctx) {
        throw new Error("useGameContext must be used inside <GameProvider>");
    }
    return ctx;
};
