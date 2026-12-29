"""
# Definition for a Node.
class Node:
    def __init__(self, val: int = 0, neighbors: Optional[List['Node']] = None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []
"""


class Solution:
    def cloneGraph(self, node: Optional["Node"]) -> Optional["Node"]:
        if not node:
            return None

        visited = {}

        def dfs(curr):

            cloned = Node(curr.val)
            visited[curr] = cloned

            neighbors = []
            for n in curr.neighbors:
                cloned.neighbors.append(visited[n] if n in visited else dfs(n))

            return cloned

        return dfs(node)
