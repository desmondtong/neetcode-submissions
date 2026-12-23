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
     * @return {number[]}
     */
    rightSideView(root) {
        if (!root) return [];

        let out = [];
        let q = [root];

        let head = 0;
        while (head < q.length) {
            const curLen = q.length;
            const nodeCurLevel = [];
            for (let i = head; i < curLen; i++) {
                const node = q[head++];
                nodeCurLevel.push(node.val);

                if (node.right) q.push(node.right);
                if (node.left) q.push(node.left);
            }
            out.push(nodeCurLevel[0])
        }

        return out;
    }
}
