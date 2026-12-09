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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let count = 0;
        let out = null;
        const inOrder = (node) => {
            if (!node) return;

            inOrder(node.left); // check left first cause smaller

            count++;
            if (count == k) {
                out = node.val;
                return;
            }

            inOrder(node.right);
        };

        inOrder(root);
        return out;
    }
}
