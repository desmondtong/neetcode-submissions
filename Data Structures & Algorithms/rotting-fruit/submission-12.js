class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let fresh = 0;
        let q = [];

        // get first batch rotten fruits into q
        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == 2) {
                    q.push([r, c]);
                } else if (grid[r][c] == 1) {
                    fresh++;
                }
            }
        }
        console.log({ fresh, q });
        if (q.length == 0 && fresh == 0) return 0

        // multi-source bfs
        let minutes = -1;
        let head = 0;
        while (head < q.length) {
            const curLen = q.length;
            minutes++;

            for (let i = head; i < curLen; i++) {
                const [r, c] = q[head++];

                for (let [dr, dc] of DIRS) {
                    const [nr, nc] = [r + dr, c + dc];
                    if (
                        nr < 0 ||
                        nr >= grid.length ||
                        nc < 0 ||
                        nc >= grid[0].length ||
                        grid[nr][nc] != 1
                    )
                        continue;

                    // rot it, then add to q
                    grid[nr][nc] = 2;
                    q.push([nr, nc]);
                    fresh--;
                }
            }
        }

        return fresh == 0 ? minutes : -1;
    }
}
const DIRS = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
];
