# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        def dfs(node, maxVal):
            if not node:
                return 0

            isGood = 1 if node.val >= maxVal else 0
            newMaxVal = max(maxVal, node.val)

            left = dfs(node.left, newMaxVal)
            right = dfs(node.right, newMaxVal)

            return isGood + left + right

        return dfs(root, root.val)
