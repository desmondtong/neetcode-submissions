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
        let res = [root.val];
        while (q.length) {
            const size = q.length;
            let isLevelSettled = false;
            console.log(
                "queue",
                q.map((item) => item.val),
            );
            for (let i = 0; i < size; i++) {
                const node = q.shift();
                console.log("pop", node.val);

                // put into queue
                if (node.right) q.push(node.right);
                if (node.left) q.push(node.left);

                // select tail.next
                if (!isLevelSettled && node.right) {
                    console.log("selected", node.right.val);
                    res.push(node.right.val);
                    isLevelSettled = true;
                } else if (!isLevelSettled && node.left) {
                    console.log("selected", node.left.val);
                    res.push(node.left.val);
                    isLevelSettled = true;
                }
            }
        }

        return res;
    }
}
