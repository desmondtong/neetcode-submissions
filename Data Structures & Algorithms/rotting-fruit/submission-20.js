class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let ROW = grid.length;
        let COL = grid[0].length;

        let fresh = 0;
        let q = [];
        for (let r = 0; r < ROW; r++) {
            for (let c = 0; c < COL; c++) {
                if (grid[r][c] == 2) {
                    q.push([r, c]);
                } else if (grid[r][c] == 1) {
                    fresh++;
                }
            }
        }

        let minutes = 0;
        let head = 0;
        while (head < q.length && fresh > 0) {
            const curLen = q.length;
            for (let i = head; i < curLen; i++) {
                const [r, c] = q[head++];

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [r + dr, c + dc];
                    if (nr < 0 || nr >= ROW || nc < 0 || nc >= COL) continue;
                    if (grid[nr][nc] != 1) continue;

                    fresh--;
                    grid[nr][nc] = 2;
                    q.push([nr, nc]);
                }
            }

            minutes++;
        }

        return fresh > 0 ? -1 : minutes;
    }
}
const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
