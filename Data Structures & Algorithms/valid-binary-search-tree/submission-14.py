# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, right=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def isValidBST(self, root: Optional[TreeNode], lo=float("-inf"), hi=float("inf")) -> bool:
        if not root:
            return True

        isValid = lo < root.val < hi
        left = self.isValidBST(root.left, lo, root.val)
        right = self.isValidBST(root.right, root.val, hi)

        return isValid and left and right
