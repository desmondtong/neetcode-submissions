class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const row = heights.length;
        const col = heights[0].length;

        const pacificQ = [];
        const pacific = new Set();
        const atlanticQ = [];
        const atlantic = new Set();

        for (let r = 0; r < row; r++) {
            for (let c = 0; c < col; c++) {
                if (r == 0 || c == 0) pacificQ.push([r, c]);
                if (r == row - 1 || c == col - 1) atlanticQ.push([r, c]);
            }
        }

        const dfs = (queue, set) => {
            let head = 0
            while (head < queue.length) {
                const curLen = queue.length;
                for (let i = head; i < curLen; i++) {
                    const [r, c] = queue[head++];

                    set.add(`${r}_${c}`);
                    for (let [dr, dc] of DIRS) {
                        const [nr, nc] = [r + dr, c + dc];
                        if (nr < 0 || nr >= row || nc < 0 || nc >= col) continue;
                        if (heights[nr][nc] < heights[r][c]) continue;
                        if (set.has(`${nr}_${nc}`)) continue;

                        set.add(`${nr}_${nc}`);
                        queue.push([nr, nc]);
                    }
                }
            }
        };
        dfs(pacificQ, pacific);
        dfs(atlanticQ, atlantic);

        // console.log(pacific);
        // console.log(atlantic);
        // console.log(pacific.intersection(atlantic));

        const out = [...pacific.intersection(atlantic)].map((item) => [
            Number(item.split("_")[0]),
            Number(item.split("_")[1]),
        ]);

        return out;
    }
}
const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
