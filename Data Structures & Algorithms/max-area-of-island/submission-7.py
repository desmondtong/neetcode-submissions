class Solution:
    def maxAreaOfIsland(self, grid: List[List[int]]) -> int:
        row = len(grid)
        col = len(grid[0])
        best = 0

        def bfs(r, c):
            if not (0 <= r < row and 0 <= c < col) or grid[r][c] != 1:
                return 0

            grid[r][c] = 0

            return 1 + bfs(r + 1, c) + bfs(r - 1, c) + bfs(r, c + 1) + bfs(r, c - 1)

        for r in range(row):
            for c in range(col):
                if grid[r][c] == 1:
                    area = bfs(r, c)
                    best = max(best, area)

        return best
