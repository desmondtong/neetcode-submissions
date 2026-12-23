# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        if not root:
            return []

        out = []
        q = deque()
        q.append(root)

        while q:
            rightMostNode = None
            for _ in range(len(q)):
                node = q.popleft()
                rightMostNode = node.val

                if node.left:
                    q.append(node.left)
                if node.right:
                    q.append(node.right)

            out.append(rightMostNode)

        return out
