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

        return (
            lo < root.val < hi
            and self.isValidBST(root.left, lo, root.val)
            and self.isValidBST(root.right, root.val, hi)
        )
