class Solution:
    def validTree(self, n: int, edges: List[List[int]]) -> bool:
        if len(edges) != n - 1:
            return False

        # check if there is cycle
        parent = [i for i in range(n)]

        def find(x):
            if parent[x] != x:
                parent[x] = find(parent[x])

            return parent[x]

        for a, b in edges:
            ra, rb = find(a), find(b)
            if ra == rb:  # cycle detected
                return False

            parent[ra] = rb

        return True
