class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const row = heights.length;
        const col = heights[0].length;

        const pacific = Array.from({ length: row }, () => new Array(col).fill(false));
        const atlantic = Array.from({ length: row }, () => new Array(col).fill(false));

        const dfs = (r, c, ocean) => {
            let stack = [[r, c]];
            console.log("==", { r, c });

            while (stack.length) {
                const [r, c] = stack.pop();
                ocean[r][c] = true;

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [r + dr, c + dc];
                    if (nr < 0 || nr >= row || nc < 0 || nc >= col) continue;
                    if (heights[nr][nc] < heights[r][c]) continue;
                    if (ocean[nr][nc]) continue;

                    ocean[nr][nc] = true;
                    console.log({ nr, nc });
                    stack.push([nr, nc]);
                }
            }
        };

        // top and bottom borders
        for (let c = 0; c < col; c++) {
            // top
            if (!pacific[0][c]) dfs(0, c, pacific);

            // bottom
            if (!atlantic[row - 1][c]) dfs(row - 1, c, atlantic);
        }

        // left and right borders
        for (let r = 0; r < row; r++) {
            // left
            if (!pacific[r][0]) dfs(r, 0, pacific);

            // right
            if (!atlantic[r][col - 1]) dfs(r, col - 1, atlantic);
        }

        const out = [];
        for (let r = 0; r < row; r++) {
            for (let c = 0; c < col; c++) {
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
