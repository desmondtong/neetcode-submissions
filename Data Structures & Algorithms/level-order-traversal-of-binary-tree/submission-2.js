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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return [];

        let q = [root];
        let head = 0;

        let out = [];
        while (head < q.length) {
            const curLevelLen = q.length;
            const curLevelArr = [];
            // console.log({ curLevelLen });
            for (let i = head; i < curLevelLen; i++) {
                const node = q[head++];

                // console.log(node.val);
                curLevelArr.push(node.val);
                if (node.left) q.push(node.left);
                if (node.right) q.push(node.right);
            }
            out.push(curLevelArr);
        }

        return out;
    }
}
