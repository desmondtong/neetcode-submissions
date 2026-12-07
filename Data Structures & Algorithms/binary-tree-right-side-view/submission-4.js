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

        let q = [root];
        let head = 0;
        let res = [];
        while (head < q.length) {
            const size = q.length;
            const rightMostNode = head;
            for (let i = head; i < size; i++) {
                // console.log({ i, rightMostNode });
                const node = q[head++];
                // console.log("pop", node.val);

                // put into queue
                if (node.right) q.push(node.right);
                if (node.left) q.push(node.left);

                // select tail.next
                if (i == rightMostNode) res.push(node.val);
            }
        }

        return res;
    }
}
