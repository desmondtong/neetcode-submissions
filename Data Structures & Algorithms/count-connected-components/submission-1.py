class Solution:
    def countComponents(self, n: int, edges: List[List[int]]) -> int:
        adjList = [[] for i in range(n)]
        for a, b in edges:
            adjList[a].append(b)
            adjList[b].append(a)

        def dfs(node):
            seen.add(node)

            for n in adjList[node]:
                if n not in seen:
                    dfs(n)

        count = 0
        seen = set()
        for i in range(n):
            if i not in seen:
                count += 1
                dfs(i)

        return count
