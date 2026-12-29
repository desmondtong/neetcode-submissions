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
     * @return {boolean}
     */
    isValidBST(root, min = -Infinity, max = Infinity) {
        if (!root) return true;

        if (root.val <= min || root.val >= max) return false;

        const left = this.isValidBST(root.left, Math.min(root.val, min), root.val);
        const right = this.isValidBST(root.right, root.val, Math.max(root.val, max));
        // console.log(root.val, left, right);

        return left && right;
    }
}
