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

        map = {}

        def dfs(n):
            if n in map:
                return map.get(n)

            cloned = Node(n.val)
            map[n] = cloned
            for neighbor in n.neighbors:
                cloned.neighbors.append(dfs(neighbor))

            return cloned

        return dfs(node)
