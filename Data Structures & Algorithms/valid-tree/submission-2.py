class Solution:
    def validTree(self, n: int, edges: List[List[int]]) -> bool:
        if len(edges) != n - 1:
            return False

        adjList = [[] for i in range(n)]
        for a, b in edges:
            adjList[a].append(b)
            adjList[b].append(a)

        seen = set()

        def dfs(node):
            seen.add(node)

            for neighbour in adjList[node]:
                if neighbour not in seen:
                    dfs(neighbour)

        dfs(0)

        return len(seen) == n
