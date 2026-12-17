DIRS = ((1, 0), (0, 1), (-1, 0), (0, -1))


class Solution:
    def islandsAndTreasure(self, grid: List[List[int]]) -> None:
        row = len(grid)
        col = len(grid[0])
        q = deque([(r, c) for r in range(row) for c in range(col) if grid[r][c] == 0])

        dist = 0
        while q:
            dist += 1
            for _ in range(len(q)):
                r, c = q.popleft()

                for dr, dc in DIRS:
                    nr, nc = r + dr, c + dc
                    if not (0 <= nr < row and 0 <= nc < col):
                        continue
                    if grid[nr][nc] != 2147483647:
                        continue

                    grid[nr][nc] = dist
                    q.append((nr, nc))
