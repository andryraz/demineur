import { Cell } from "./create-board";

export const createEmptyBoard = (size: number): Cell[][] => {
    return Array.from({ length: size }, () =>
        Array.from({ length: size }, () => ({
            isBomb: false,
            revealed: false,
            adjacent: 0,
        }))
    );
};
