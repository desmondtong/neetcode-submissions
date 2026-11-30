from collections import deque

DIRS = ((1, 0), (0, 1), (-1, 0), (0, -1))


class Solution:
    def orangesRotting(self, grid: List[List[int]]) -> int:
        row = len(grid)
        col = len(grid[0])

        fresh = 0
        q = deque([])
        for r in range(row):
            for c in range(col):
                if grid[r][c] == 2:
                    q.append((r, c))
                elif grid[r][c] == 1:
                    fresh += 1

        minute = 0
        while q and fresh:
            for _ in range(len(q)):
                r, c = q.popleft()

                for dr, dc in DIRS:
                    nr, nc = r + dr, c + dc

                    if 0 <= nr < row and 0 <= nc < col and grid[nr][nc] == 1:
                        # rotte the fruit
                        grid[nr][nc] = 2
                        q.append((nr, nc))
                        fresh -= 1
            minute += 1
            # print(f"{minute=} {q=}")

        return -1 if fresh else minute
