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
    isValidBST(root) {
        const dfs = (node, lo, hi) => {
            if (!node) return true;
            if (node.val <= lo || node.val >= hi) return false;

            const left = dfs(node.left, lo, node.val);
            const right = dfs(node.right, node.val, hi);

            return left && right;
        };

        return dfs(root, -Infinity, Infinity);
    }
}
