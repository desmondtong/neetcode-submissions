const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const ROW = grid.length;
        const COL = grid[0].length;
        let best = 0;

        const dfs = (r, c) => {
            if (r < 0 || r >= ROW || c < 0 || c >= COL || grid[r][c] !== 1) return 0;

            grid[r][c] = "#";

            return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
        };

        for (let r = 0; r < ROW; r++) {
            for (let c = 0; c < COL; c++) {
                if (grid[r][c] == 1) {
                    const area = dfs(r, c);
                    best = Math.max(best, area);
                }
            }
        }

        return best;
    }
}
