export type Direction = "up" | "down" | "left" | "right";

export interface BoardCell {
    id: string;
    value: number;
    x: number;
    y: number;
}

export interface MergeEvent {
    id: string;
    x: number;
    y: number;
    points: number;
}

/**
 * Ошибка, выбрасываемая при попытке добавить ячейку на полностью заполненное поле.
 */
export class BoardFilled extends Error {
    constructor() {
        super();
        this.name = "BoardFilled";
        this.message = "Board has maxmimum number of cells possible";
    }
}