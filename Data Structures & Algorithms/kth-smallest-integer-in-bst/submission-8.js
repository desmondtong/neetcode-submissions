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
        const bfs = (node) => {
            if (!node || ans != null) return;

            // console.log({ node });
            bfs(node.left);

            count++;
            if (count == k) {
                ans = node.val;
                // console.log(node.val, { count, ans });
                return;
            }

            bfs(node.right);
        };
        bfs(root);
        // console.log(count, ans);

        return ans;
    }
}
//
