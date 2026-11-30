class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const row = grid.length;
        const col = grid[0].length;

        let q = [];
        let fresh = 0;
        for (let r = 0; r < row; r++) {
            for (let c = 0; c < col; c++) {
                if (grid[r][c] == 2) q.push([r, c]);
                else if (grid[r][c] == 1) fresh++;
            }
        }

        let minutes = 0;
        let head = 0;
        while (fresh && head < q.length) {
            const curQLen = q.length;

            console.log({ q });
            // bfs level by level - minute by minute
            for (let n = head; n < curQLen; n++) {
                const [r, c] = q[head++];

                for (const [dr, dc] of DIRS) {
                    const [nr, nc] = [r + dr, c + dc];
                    if (grid[nr]?.[nc] != 1) continue;

                    // marked as rotten & push into the queue
                    grid[nr][nc] = 2;
                    q.push([nr, nc]);
                    fresh--;
                }
            }

            minutes++;
            // console.log("queue added", { minutes, q });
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
