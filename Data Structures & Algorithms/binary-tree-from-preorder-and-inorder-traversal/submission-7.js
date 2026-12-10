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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        const inorderIdxMap = new Map();
        for (let i = 0; i < inorder.length; i++) inorderIdxMap.set(inorder[i], i);

        const slice = (preIdx, [inL, inR]) => {
            if (inL > inR) return null;

            const parentVal = preorder[preIdx];
            const mid = inorderIdxMap.get(parentVal);

            // active range of left and right inorder arrays
            const lInRange = [inL, mid - 1];
            const rInRange = [mid + 1, inR];

            const lPreIdx = preIdx + 1;
            const lSize = mid - inL;
            const rPreIdx = preIdx + 1 + lSize;

            // construct tree
            const root = new TreeNode(parentVal);
            root.left = slice(lPreIdx, lInRange);
            root.right = slice(rPreIdx, rInRange);

            return root;
        };

        return slice(0, [0, inorder.length - 1]);
    }
}
