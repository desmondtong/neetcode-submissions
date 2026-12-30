class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const dfs = (r, c) => {
            const st = [[r, c]];
            grid[r][c] = 0;

            let area = 1;
            while (st.length) {
                const [cr, cc] = st.pop();

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [cr + dr, cc + dc];

                    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
                    if (grid[nr][nc] != 1) continue;

                    grid[nr][nc] = 0;
                    area++;
                    st.push([nr, nc]);
                }
            }

            return area;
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
