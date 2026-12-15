/**
 * Definition for a binary tree root.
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
     * @return {boolean}
     */
    isValidBST(root, lo = -Infinity, hi = Infinity) {
        if (!root) return true;

        const isValid = root.val > lo && root.val < hi;
        const left = this.isValidBST(root.left, lo, root.val);
        const right = this.isValidBST(root.right, root.val, hi);

        return isValid && left && right;
    }
}
