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
            for (let neighbor of node.neighbors) {
                const n = map.has(neighbor) ? map.get(neighbor) : dfs(neighbor);
                cloned.neighbors.push(n);
            }

            return cloned;
        };

        return dfs(node);
    }
}
