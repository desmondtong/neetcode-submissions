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

        def recursion(inL, inR):
            nonlocal preIdx

            if inL > inR:
                return None

            parentVal = preorder[preIdx]
            mid = inorderMap.get(parentVal)

            # get range of L & R inorder arrays
            lInRange = [inL, mid - 1]
            rInRange = [mid + 1, inR]

            # preIdx for preorder
            # lPreIdx = preIdx + 1
            # rPreIdx = preIdx + 1 + (mid - inL)
            preIdx += 1

            # construct tree
            root = TreeNode(parentVal)
            root.left = recursion(lInRange[0], lInRange[1])
            root.right = recursion(rInRange[0], rInRange[1])

            return root

        return recursion(0, len(inorder) - 1)
