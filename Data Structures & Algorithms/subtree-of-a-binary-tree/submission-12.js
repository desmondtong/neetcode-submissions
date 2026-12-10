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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSametree(p, q) {
        if (!p && !q) return true;
        if (!p || !q) return false;

        if (p.val != q.val) return false;
        const left = this.isSametree(p.left, q.left);
        const right = this.isSametree(p.right, q.right);
        // console.log(p.val, q.val, { left, right });

        return left && right;
    }

    isSubtree(root, subRoot) {
        if (!root) return false;

        if (this.isSametree(root, subRoot)) return true;
        const left = this.isSubtree(root.left, subRoot);
        const right = this.isSubtree(root.right, subRoot);

        return left || right;
    }
}
