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
        const dfs = (node, hi) => {
            if (!node) return 0;

            const isGood = node.val >= hi ? 1 : 0;
            const nextHi = Math.max(node.val, hi);

            const left = dfs(node.left, nextHi);
            const right = dfs(node.right, nextHi);
            // console.log(node.val, { isGood, left, right });

            return isGood + left + right;
        };
        // console.log("result:", );

        return dfs(root, -Infinity);
    }
}
