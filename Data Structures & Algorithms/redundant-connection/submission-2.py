class Solution:
    def findRedundantConnection(self, edges: List[List[int]]) -> List[int]:
        # initialise, all node is the parent of themselves
        parent = [i for i in range(len(edges) + 1)]

        def find(x):
            # if parent[x] == x, means x is the leadeer of the entire group
            if parent[x] != x:
                # find the parent of the current parent
                parent[x] = find(parent[x])

            return parent[x]

        for a, b in edges:
            ra, rb = find(a), find(b)
            if ra == rb:
                return [a, b]
            parent[ra] = rb
