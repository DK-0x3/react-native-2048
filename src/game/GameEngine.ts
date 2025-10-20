import {BoardCell, BoardFilled, Direction, MergeEvent} from "../types";
import {BOARD_SIZE} from "../constants";
import {generateId, getRandomPosition} from "./utils";

class GameEngine {
    private board: BoardCell[] = [];

    constructor() {

    }

    /**
     * Возвращает все ячейки с указанной координатой `x` (строка),
     * отсортированные по `y` (слева направо).
     *
     * @param {number} x - индекс строки
     * @returns {BoardCell[]} массив ячеек строки
     */
    public getCellsWithX = (x: number) =>
        this.board.filter((cell) => cell.x === x).sort((a, b) => a.y - b.y);

    /**
     * Возвращает все ячейки с указанной координатой `y` (столбец),
     * отсортированные по `x` (сверху вниз).
     *
     * @param {number} y - индекс столбца
     * @returns {BoardCell[]} массив ячеек столбца
     */
    public getCellsWithY = (y: number) =>
        this.board.filter((cell) => cell.y === y).sort((a, b) => a.x - b.x);

    /**
     * Возвращает ячейку по указанным координатам.
     *
     * @param {number} x - координата X (строка)
     * @param {number} y - координата Y (столбец)
     * @returns {BoardCell | undefined} найденная ячейка или undefined
     */
    public getCellWithXY = (x: number, y: number) =>
        this.board.find((cell) => cell.x === x && cell.y === y);

    /**
     * Возвращает все ячейки.
     */
    public getBoard = () => this.board;

    /**
     * Добавляет ячейку.
     */
    public addCell = (cell: BoardCell) => {
        this.board.push(cell);
    }

    /**
     * Удаляет указанную ячейку с доски.
     * @param {BoardCell} cell - ячейка, которую нужно удалить
     */
    public removeCell = (cell: BoardCell) => {
        const idx = this.board.indexOf(cell);
        if (idx >= 0) this.board.splice(idx, 1);
    };

    /**
     * Создаёт новую ячейку (2 или 4) на случайной свободной позиции.
     * Если поле заполнено — выбрасывает ошибку `BoardFilled`.
     *
     * @throws {BoardFilled} если поле заполнено
     */
    public spawnCell = (): void => {
        if (this.board.length === BOARD_SIZE * BOARD_SIZE) {
            throw new BoardFilled();
        }
        const { x, y } = getRandomPosition();

        const cellWithPosition = gameEngine.getCellWithXY(x, y);
        if (cellWithPosition) {
            return this.spawnCell();
        } else {
            this.addCell({
                id: generateId(),
                x,
                y,
                value: Math.random() < 0.9 ? 2 : 4,
            });
        }
    };

    /**
     * Полностью очищает игровое поле.
     */
    public resetBoard = () => {
        this.board.length = 0;
    };

    /**
     * Запускает новую игру: очищает поле и создаёт две стартовые ячейки.
     */
    public startGame = () => {
        this.resetBoard();
        this.spawnCell();
        this.spawnCell();
    };

    /**
     * Выводит текущее состояние доски в консоль в виде таблицы.
     * Используется для отладки.
     */
    public logBoard = () => {
        console.log("=== LOG ===");
        for (let x = 0; x < BOARD_SIZE; ++x) {
            const line = gameEngine.getCellsWithX(x);
            const arr = new Array(BOARD_SIZE).fill(0);
            line.forEach(({ y, value }) => (arr[y] = value));
            console.log(`${x + 1} |${arr.join("|")}|`);
        }
    };

    /**
     * Выполняет движение всех ячеек в заданном направлении
     * с возможными слияниями и добавлением новой ячейки.
     *
     * @param {Direction} direction - направление ("up" | "down" | "left" | "right")
     * @param {(ev: MergeEvent) => void} onMerge - callback, вызываемый при каждом слиянии
     */
    public move = (direction: Direction, onMerge: (ev: MergeEvent) => void) => {
        switch (direction) {
            case "left": {
                for (let x = 0; x < BOARD_SIZE; ++x) {
                    const line = this.getCellsWithX(x);
                    let y = 0;
                    const doubledCells: BoardCell[] = [];
                    const removedCells: BoardCell[] = [];

                    line.forEach((cell, index) => {
                        if (index === 0) {
                            cell.y = y++;
                            return;
                        }
                        const prevCell = line[index - 1];
                        if (
                            prevCell.value === cell.value &&
                            !removedCells.includes(prevCell) &&
                            !doubledCells.includes(prevCell)
                        ) {
                            const newValue = prevCell.value * 2;
                            prevCell.value = newValue;
                            removedCells.push(cell);
                            doubledCells.push(prevCell);

                            // событие слияния
                            onMerge({ id: generateId(), x: prevCell.x, y: prevCell.y, points: newValue });
                        } else {
                            cell.y = y++;
                        }
                    });

                    removedCells.forEach(cell => this.removeCell(cell));
                }
                break;
            }
            case "right": {
                for (let x = 0; x < BOARD_SIZE; ++x) {
                    const line = this.getCellsWithX(x).reverse();
                    let y = BOARD_SIZE - 1;
                    const doubledCells: BoardCell[] = [];
                    const removedCells: BoardCell[] = [];

                    line.forEach((cell, index) => {
                        if (index === 0) {
                            cell.y = y--;
                            return;
                        }
                        const prevCell = line[index - 1];
                        if (
                            prevCell.value === cell.value &&
                            !removedCells.includes(prevCell) &&
                            !doubledCells.includes(prevCell)
                        ) {
                            const newValue = prevCell.value * 2;
                            prevCell.value = newValue;
                            removedCells.push(cell);
                            doubledCells.push(prevCell);

                            onMerge({ id: generateId(), x: prevCell.x, y: prevCell.y, points: newValue });
                        } else {
                            cell.y = y--;
                        }
                    });

                    removedCells.forEach(cell => this.removeCell(cell));
                }
                break;
            }
            case "up": {
                for (let y = 0; y < BOARD_SIZE; ++y) {
                    const line = this.getCellsWithY(y);
                    let x = 0;
                    const doubledCells: BoardCell[] = [];
                    const removedCells: BoardCell[] = [];

                    line.forEach((cell, index) => {
                        if (index === 0) {
                            cell.x = x++;
                            return;
                        }
                        const prevCell = line[index - 1];
                        if (
                            prevCell.value === cell.value &&
                            !removedCells.includes(prevCell) &&
                            !doubledCells.includes(prevCell)
                        ) {
                            const newValue = prevCell.value * 2;
                            prevCell.value = newValue;
                            removedCells.push(cell);
                            doubledCells.push(prevCell);

                            onMerge({ id: generateId(), x: prevCell.x, y: prevCell.y, points: newValue });
                        } else {
                            cell.x = x++;
                        }
                    });

                    removedCells.forEach(cell => this.removeCell(cell));
                }
                break;
            }
            case "down": {
                for (let y = 0; y < BOARD_SIZE; ++y) {
                    const line = gameEngine.getCellsWithY(y).reverse();
                    let x = BOARD_SIZE - 1;
                    const doubledCells: BoardCell[] = [];
                    const removedCells: BoardCell[] = [];

                    line.forEach((cell, index) => {
                        if (index === 0) {
                            cell.x = x--;
                            return;
                        }
                        const prevCell = line[index - 1];
                        if (
                            prevCell.value === cell.value &&
                            !removedCells.includes(prevCell) &&
                            !doubledCells.includes(prevCell)
                        ) {
                            const newValue = prevCell.value * 2;
                            prevCell.value = newValue;
                            removedCells.push(cell);
                            doubledCells.push(prevCell);

                            onMerge({ id: generateId(), x: prevCell.x, y: prevCell.y, points: newValue });
                        } else {
                            cell.x = x--;
                        }
                    });

                    removedCells.forEach(cell => this.removeCell(cell));
                }
                break;
            }
        }

        this.spawnCell();
    };
}

export const gameEngine = new GameEngine();