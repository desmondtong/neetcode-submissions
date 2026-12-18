class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const rows = heights.length;
        const cols = heights[0].length;

        const pacific = Array.from({ length: rows }, () => new Array(cols).fill(false));
        const atlantic = Array.from({ length: rows }, () => new Array(cols).fill(false));
        // console.log(pacific);

        const dfs = (r, c, ocean) => {
            console.log({ r, c });
            let st = [[r, c]];
            ocean[r][c] = true;

            while (st.length) {
                const [cr, cc] = st.pop();
                const curHeight = heights[cr][cc];

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [cr + dr, cc + dc];
                    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                    if (heights[nr][nc] < curHeight || ocean[nr][nc]) continue;

                    ocean[nr][nc] = true;
                    st.push([nr, nc]);
                }
            }
        };

        // top and bottom border
        for (let c = 0; c < cols; c++) {
            if (!pacific[0][c]) dfs(0, c, pacific);
            if (!atlantic[rows - 1][c]) dfs(rows - 1, c, atlantic);
        }

        // left and right border
        for (let r = 0; r < rows; r++) {
            if (!pacific[r][0]) dfs(r, 0, pacific);
            if (!atlantic[r][cols - 1]) dfs(r, cols - 1, atlantic);
        }

        // get cells that exists in both ocean
        const out = [];

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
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
