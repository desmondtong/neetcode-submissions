class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const ROWS = board.length;
        const COLS = board[0].length;

        const skip = Array.from({ length: ROWS }, () => new Array(COLS).fill(false));

        const dfs = (r, c) => {
            const q = [[r, c]];
            skip[r][c] = true;

            while (q.length) {
                const [cr, cc] = q.pop();

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [cr + dr, cc + dc];
                    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
                    if (board[nr][nc] != "O" || skip[nr][nc]) continue;

                    skip[nr][nc] = true;
                    q.push([nr, nc]);
                }
            }
        };

        // top and bottom border
        for (let c = 0; c < COLS; c++) {
            if (!skip[0][c] && board[0][c] == "O") dfs(0, c);
            if (!skip[ROWS - 1][c] && board[ROWS - 1][c] == "O") dfs(ROWS - 1, c);
        }

        // left and right border
        for (let r = 0; r < ROWS; r++) {
            if (!skip[r][0] && board[r][0] == "O") dfs(r, 0);
            if (!skip[r][COLS - 1] && board[r][COLS - 1] == "O") dfs(r, COLS - 1);
        }

        for (let r = 1; r < ROWS - 1; r++) {
            for (let c = 1; c < COLS - 1; c++) {
                if (board[r][c] == "O" && !skip[r][c]) board[r][c] = "X";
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
