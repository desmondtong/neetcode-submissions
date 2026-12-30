class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const dfs = (r, c) => {
            const st = [[r, c]];
            grid[r][c] = "0";

            while (st.length) {
                const [cr, cc] = st.pop();

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [cr + dr, cc + dc];
                    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
                    if (grid[nr][nc] != "1") continue;

                    grid[nr][nc] = "0";
                    st.push([nr, nc]);
                }
            }
        };

        let count = 0;
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] == 1) {
                    count++;
                    dfs(r, c);
                }
            }
        }

        return count;
    }
}
const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
