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
        const inorderIdx = new Map();
        for (let i = 0; i < inorder.length; i++) inorderIdx.set(inorder[i], i);

        let preorderIdx = 0;
        const bfs = (inL, inR) => {
            if (inL > inR) return null;

            const curVal = preorder[preorderIdx++]; // to update idx
            const mid = inorderIdx.get(curVal);
            // console.log({ curVal, mid });

            const newNode = new TreeNode(curVal);
            newNode.left = bfs(inL, mid - 1);
            newNode.right = bfs(mid + 1, inR);

            return newNode;
        };

        return bfs(0, inorder.length - 1);
    }
}
