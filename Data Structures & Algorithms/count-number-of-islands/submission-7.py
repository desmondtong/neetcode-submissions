DIRS = ((1, 0), (0, 1), (-1, 0), (0, -1))


class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        row = len(grid)
        col = len(grid[0])
        count = 0

        def dfs(r, c):
            if not (0 <= r < row and 0 <= c < col) or grid[r][c] != "1":
                return

            grid[r][c] = "#"
            for dr, dc in DIRS:
                dfs(r + dr, c + dc)

        for r in range(row):
            for c in range(col):
                if grid[r][c] == "1":
                    count += 1
                    dfs(r, c)

        return count
