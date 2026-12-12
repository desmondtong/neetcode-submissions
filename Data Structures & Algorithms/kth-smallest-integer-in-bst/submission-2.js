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
        let ans = null;
        let count = 0;
        const dfs = (node) => {
            if (!node || ans != null) return ans;

            dfs(node.left);
            count++;
            if (count == k) {
                ans = node.val;
                return ans;
            }
            dfs(node.right);
        };
        dfs(root);

        return ans;
    }
}
// 