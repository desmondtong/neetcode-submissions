# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        def preOrder(node, maxSoFar):
            if not node:
                return 0

            isCurGood = 1 if node.val >= maxSoFar else 0
            m = max(maxSoFar, node.val)

            leftGoodNodes = preOrder(node.left, m)
            rightGoodNodes = preOrder(node.right, m)

            return isCurGood + leftGoodNodes + rightGoodNodes

        return preOrder(root, float('-inf'))
