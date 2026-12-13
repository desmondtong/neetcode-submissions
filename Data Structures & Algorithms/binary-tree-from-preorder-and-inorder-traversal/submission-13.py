# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        inorderMap = {inorder[i]: i for i in range(len(inorder))}

        preIdx = 0

        def preOrder(inL, inR):
            nonlocal preIdx
            if inL > inR:
                return None

            nodeVal = preorder[preIdx]
            inMid = inorderMap.get(nodeVal)

            node = TreeNode(nodeVal)
            preIdx += 1

            node.left = preOrder(inL, inMid - 1)
            node.right = preOrder(inMid + 1, inR)

            return node

        return preOrder(0, len(inorder) - 1)
