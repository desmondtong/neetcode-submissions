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
    isBalanced(root) {
        let balanced = true;
        const dfs = (node) => {
            if (!node || !balanced) return 0;

            const left = dfs(node.left);
            const right = dfs(node.right);
            // console.log(node.val, { left, right });
            if (Math.abs(left - right) > 1) balanced = false;

            return 1 + Math.max(left, right);
        };
        dfs(root);

        return balanced;
    }
}
