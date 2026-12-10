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
        const idxMap = new Map();
        for (let i = 0; i < inorder.length; i++) idxMap.set(inorder[i], i);

        const slice = (preIdx, [inorderL, inorderR]) => {
            // if (preIdx >= preorder.length) return;
            if (inorderL > inorderR) return null;

            // const parentVal = preO[0];
            const parentVal = preorder[preIdx];
            // const mid = inO.indexOf(parentVal);
            const mid = idxMap.get(parentVal);
            // console.log({ preIdx, parentVal });

            // const leftInO = inO.slice(0, mid);
            const leftInO = [inorderL, mid - 1];
            // const rightInO = inO.slice(mid + 1);
            const rightInO = [mid + 1, inorderR];
            // console.log({ leftInO, rightInO });

            // const leftPreO = preO.slice(1, mid + 1);
            const leftPreIdx = preIdx + 1;
            // const rightPreO = preO.slice(mid + 1);
            const leftSize = mid - inorderL;
            const rightPreIdx = preIdx + 1 + leftSize;

            // console.log({ leftPreO, rightPreO });
            // console.log({ leftInO, rightInO });

            const root = new TreeNode(parentVal);
            // root.left = slice(leftPreO, leftInO);
            root.left = slice(leftPreIdx, leftInO);
            // root.right = slice(rightPreO, rightInO);
            root.right = slice(rightPreIdx, rightInO);

            return root;
        };

        return slice(0, [0, inorder.length - 1]);
    }
}
