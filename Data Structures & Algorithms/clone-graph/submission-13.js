/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if (!node) return null;

        const map = new Map();
        const dfs = (node) => {
            const cloned = new Node(node.val);
            map.set(node, cloned);

            const neighbors = [];
            for (const n of node.neighbors) {
                if (map.has(n)) {
                    neighbors.push(map.get(n));
                } else {
                    neighbors.push(dfs(n));
                }
            }
            cloned.neighbors = neighbors;

            return cloned;
        };

        return dfs(node);
    }
}
