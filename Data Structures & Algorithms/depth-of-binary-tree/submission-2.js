/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
        if (!root) return 0;

        const leftCnt = this.maxDepth(root.left);
        const rightCnt = this.maxDepth(root.right);
        const CntAtCurNode = 1 + Math.max(leftCnt, rightCnt);

        return CntAtCurNode;
    }
}
