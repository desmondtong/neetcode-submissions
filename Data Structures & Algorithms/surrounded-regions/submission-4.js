class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const ROWS = board.length;
        const COLS = board[0].length;

        const dfs = (r, c) => {
            const q = [[r, c]];
            board[r][c] = "#";

            while (q.length) {
                const [cr, cc] = q.pop();

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [cr + dr, cc + dc];
                    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
                    if (board[nr][nc] != "O" || board[nr][nc] == "#") continue;

                    board[nr][nc] = "#";
                    q.push([nr, nc]);
                }
            }
        };

        // top and bottom border
        for (let c = 0; c < COLS; c++) {
            if (board[0][c] == "O") dfs(0, c);
            if (board[ROWS - 1][c] == "O") dfs(ROWS - 1, c);
        }

        // left and right border
        for (let r = 0; r < ROWS; r++) {
            if (board[r][0] == "O") dfs(r, 0);
            if (board[r][COLS - 1] == "O") dfs(r, COLS - 1);
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (board[r][c] == "O") {
                    board[r][c] = "X";
                } else if (board[r][c] == "#") {
                    board[r][c] = "O";
                }
            }
        }
    }
}
const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
