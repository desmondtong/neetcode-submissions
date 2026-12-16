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

        def dfs(cur):
            nonlocal map
            if cur in map:
                return map[cur]

            cloned = Node(cur.val)
            map[cur] = cloned

            for neighbor in cur.neighbors:
                cloned.neighbors.append(dfs(neighbor))

            return cloned

        return dfs(node)
