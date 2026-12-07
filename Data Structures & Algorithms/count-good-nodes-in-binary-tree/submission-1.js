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
    goodNodes(root) {
        const preOrder = (node, maxSoFar) => {
            if (!node) return 0;

            const isCurGood = node.val >= maxSoFar ? 1 : 0;
            const max = Math.max(node.val, maxSoFar);

            const isLeftGood = preOrder(node.left, max);
            const isRightGood = preOrder(node.right, max);
            // console.log(node.val, { isCurGood, isLeftGood, isRightGood });

            return isCurGood + isLeftGood + isRightGood;
        };

        return preOrder(root, -Infinity);
    }
}
