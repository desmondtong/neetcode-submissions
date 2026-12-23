DIRS = ((1, 0), (0, 1), (-1, 0), (0, -1))


class Solution:
    def solve(self, board: List[List[str]]) -> None:
        rows = len(board)
        cols = len(board[0])

        def dfs(r, c):
            st = [(r, c)]
            board[r][c] = "#"

            while st:
                cr, cc = st.pop()

                for dr, dc in DIRS:
                    nr, nc = cr + dr, cc + dc
                    if not (0 <= nr < rows and 0 <= nc < cols):
                        continue
                    if board[nr][nc] != "O":
                        continue

                    board[nr][nc] = "#"
                    st.append((nr, nc))

        # top and btm boarder
        for c in range(cols):
            if board[0][c] == "O":
                dfs(0, c)
            if board[rows - 1][c] == "O":
                dfs(rows - 1, c)

        # left and right boarder
        for r in range(rows):
            if board[r][0] == "O":
                dfs(r, 0)
            if board[r][cols - 1] == "O":
                dfs(r, cols - 1)

        # replace O to X, # to O
        for r in range(rows):
            for c in range(cols):
                if board[r][c] == "O":
                    board[r][c] = "X"
                if board[r][c] == "#":
                    board[r][c] = "O"
