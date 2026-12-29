DIRS = ((1, 0), (0, 1), (-1, 0), (0, -1))


class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        rows = len(heights)
        cols = len(heights[0])

        pacific = [[False] * cols for i in range(rows)]
        atlantic = [[False] * cols for i in range(rows)]

        def dfs(r, c, ocean):
            ocean[r][c] = True
            st = [(r, c)]

            while st:
                cr, cc = st.pop()
                curHeight = heights[cr][cc]

                for dr, dc in DIRS:
                    nr, nc = cr + dr, cc + dc
                    if not (0 <= nr < rows and 0 <= nc < cols):
                        continue
                    if ocean[nr][nc]:
                        continue
                    if heights[nr][nc] < curHeight:
                        continue

                    ocean[nr][nc] = True
                    st.append((nr, nc))

        # for top and bottom borders
        for c in range(cols):
            if not pacific[0][c]:
                dfs(0, c, pacific)
            if not atlantic[rows - 1][c]:
                dfs(rows - 1, c, atlantic)

        # for left and right borders
        for r in range(rows):
            if not pacific[r][0]:
                dfs(r, 0, pacific)
            if not atlantic[r][cols - 1]:
                dfs(r, cols - 1, atlantic)

        out = []
        for r in range(rows):
            for c in range(cols):
                if pacific[r][c] and atlantic[r][c]:
                    out.append([r, c])

        return out
