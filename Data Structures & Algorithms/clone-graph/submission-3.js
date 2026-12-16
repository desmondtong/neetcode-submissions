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

        // create map
        const map = new Map();
        const dfs = (curr) => {
            if (map.has(curr)) return map.get(curr);

            const cloned = new Node(curr.val);
            map.set(curr, cloned);
            for (let neighbor of curr?.neighbors ?? []) {
                const n = dfs(neighbor);
                cloned.neighbors.push(n);
            }

            return cloned;
        };

        return dfs(node);
    }
}
