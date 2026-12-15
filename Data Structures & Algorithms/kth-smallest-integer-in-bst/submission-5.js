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
        let ans = null;
        const dfs = (node) => {
            if (!node || ans != null) return ans;

            dfs(node.left);
            count++;
            if (count == k) {
                ans = node.val;
                return ans;
            }
            dfs(node.right);

            return ans;
        };

        return dfs(root);
    }
}
