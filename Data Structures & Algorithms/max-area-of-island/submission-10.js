class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const dfs = (r, c) => {
            if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return 0;
            if (grid[r][c] != 1) return 0;

            grid[r][c] = 0;

            return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
        };

        let best = 0;
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] == 1) {
                    let area = dfs(r, c);
                    best = Math.max(area, best);
                }
            }
        }

        return best;
    }
}

const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
