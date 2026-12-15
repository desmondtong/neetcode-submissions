class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const rowNum = grid.length;
        const colNum = grid[0].length;
        let count = 0;

        const dfs = (r, c) => {
            if (r < 0 || r >= rowNum || c < 0 || c >= colNum) return;
            if (grid[r][c] !== "1") return;

            // marked visited
            grid[r][c] = "#";
            for (let [dr, dc] of DIRS) dfs(r + dr, c + dc);
        };

        for (let r = 0; r < rowNum; r++) {
            for (let c = 0; c < colNum; c++) {
                if (grid[r][c] == "1") {
                    // console.log("count")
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
    [-1, 0],
    [0, 1],
    [0, -1],
];
