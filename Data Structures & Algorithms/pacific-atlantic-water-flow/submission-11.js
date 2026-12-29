class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const ROWS = heights.length;
        const COLS = heights[0].length;

        const pacific = Array.from({ length: ROWS }, () => new Array(COLS).fill(false));
        const atlantic = Array.from({ length: ROWS }, () => new Array(COLS).fill(false));

        const dfs = (r, c, ocean) => {
            ocean[r][c] = true;
            let st = [[r, c]];

            while (st.length) {
                // console.log(st);
                const [cr, cc] = st.pop();
                const curHeight = heights[cr][cc];
                // console.log({ cr, cc, curHeight });

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [cr + dr, cc + dc];

                    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
                    if (ocean[nr][nc]) continue;
                    if (heights[nr][nc] < curHeight) continue;

                    st.push([nr, nc]);
                    ocean[nr][nc] = true;
                }
            }
        };

        // for top and bottom border
        for (let c = 0; c < COLS; c++) {
            if (!pacific[0][c]) dfs(0, c, pacific);
            if (!atlantic[ROWS - 1][c]) dfs(ROWS - 1, c, atlantic);
        }

        // for left and right border
        for (let r = 0; r < ROWS; r++) {
            if (!pacific[r][0]) dfs(r, 0, pacific);
            if (!atlantic[r][COLS - 1]) dfs(r, COLS - 1, atlantic);
        }

        // find overlapped
        const out = [];
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (pacific[r][c] && atlantic[r][c]) out.push([r, c]);
            }
        }

        return out;
    }
}
const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
