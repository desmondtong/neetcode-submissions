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
        const inorderMap = new Map();
        for (let i = 0; i < inorder.length; i++) inorderMap.set(inorder[i], i);

        let preIdx = 0;
        const recursion = (inL, inR) => {
            if (inL > inR) return null;

            const parentVal = preorder[preIdx];
            const mid = inorderMap.get(parentVal);
            // console.log({ preIdx, parentVal, mid, inL, inR });

            const parentNode = new TreeNode(parentVal);

            preIdx++;
            parentNode.left = recursion(inL, mid - 1);
            parentNode.right = recursion(mid + 1, inR);

            return parentNode;
        };

        return recursion(0, inorder.length - 1);
    }
}
