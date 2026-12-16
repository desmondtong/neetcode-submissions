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
        let count = 0;

        const dfs = (r, c) => {
            if (r < 0 || r >= ROW || c < 0 || c >= COL || grid[r][c] !== 1) return;

            count++;
            grid[r][c] = 0;
            for (let [dr, dc] of DIRS) {
                dfs(r + dr, c + dc);
            }
            best = Math.max(best, count);
        };

        for (let r = 0; r < ROW; r++) {
            for (let c = 0; c < COL; c++) {
                if (grid[r][c] == 1) {
                    count = 0;
                    dfs(r, c);
                }
            }
        }

        return best;
    }
}
