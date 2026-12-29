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

        def dfs(node):

            cloned = Node(node.val)
            map[node] = cloned

            neighbors = []
            for n in node.neighbors:
                neighbors.append(map[n] if n in map else dfs(n))
            cloned.neighbors = neighbors

            return cloned

        return dfs(node)
