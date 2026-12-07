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
        let res = [root.val];
        while (head < q.length) {
            const size = q.length;
            let isLevelSettled = false;
            for (let i = head; i < size; i++) {
                const node = q[head++];
                // console.log("pop", node.val);

                // put into queue
                if (node.right) q.push(node.right);
                if (node.left) q.push(node.left);

                // select tail.next
                if (!isLevelSettled && node.right) {
                    // console.log("selected", node.right.val);
                    res.push(node.right.val);
                    isLevelSettled = true;
                } else if (!isLevelSettled && node.left) {
                    // console.log("selected", node.left.val);
                    res.push(node.left.val);
                    isLevelSettled = true;
                }
            }
        }

        return res;
    }
}
