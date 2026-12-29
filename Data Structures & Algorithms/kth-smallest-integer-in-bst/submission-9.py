# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:
        ans = None
        count = 0

        def bfs(node):
            nonlocal ans, count
            if not node:
                return

            bfs(node.left)
            count += 1
            if count == k:
                ans = node.val

            bfs(node.right)

        bfs(root)

        return ans
