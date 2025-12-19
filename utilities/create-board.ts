import { createEmptyBoard } from "./createEmptyBoard";

export type Cell = {
    isBomb: boolean;
    revealed: boolean;
    adjacent: number; 
};


export const createBoard = (size: number, bombs: number) => {
    const board = createEmptyBoard(size);

    let placed = 0;

    while (placed < bombs) {
        const r = Math.floor(Math.random() * size);
        const c = Math.floor(Math.random() * size);

        if (!board[r][c].isBomb) {
            board[r][c].isBomb = true;
            placed++;
        }
    }

    const dirs = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],          [0, 1],
        [1, -1],  [1, 0], [1, 1]
    ];

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            if (board[row][col].isBomb) continue;

            let count = 0;
            dirs.forEach(([dx, dy]) => {
                const nr = row + dx, nc = col + dy;
                if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
                    if (board[nr][nc].isBomb) count++;
                }
            });

            board[row][col].adjacent = count;
        }
    }

    return board;
};
