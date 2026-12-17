const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        const ROW = grid.length;
        const COL = grid[0].length;

        const q = [];
        for (let r = 0; r < ROW; r++) {
            for (let c = 0; c < COL; c++) {
                if (grid[r][c] == 0) q.push([r, c]);
            }
        }

        let head = 0;
        let dist = 0;
        while (head < q.length) {
            const curLen = q.length;
            dist++;
            for (let i = head; i < curLen; i++) {
                const [r, c] = q[head++];

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [r + dr, c + dc];
                    if (nr < 0 || nr >= ROW || nc < 0 || nc >= COL) continue;
                    if (grid[nr][nc] != 2147483647) continue;

                    // console.log({ nr, nc });
                    grid[nr][nc] = dist;
                    q.push([nr, nc]);
                }
            }
        }
    }
}
