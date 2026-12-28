# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        inorderIdx = {inorder[i]: i for i in range(len(inorder))}
        preorderIdx = 0

        def bfs(left, right):
            nonlocal preorderIdx
            if left > right:
                return None

            curVal = preorder[preorderIdx]
            preorderIdx += 1
            mid = inorderIdx.get(curVal)

            curNode = TreeNode(curVal)
            curNode.left = bfs(left, mid - 1)
            curNode.right = bfs(mid + 1, right)

            return curNode

        return bfs(0, len(inorder) - 1)
