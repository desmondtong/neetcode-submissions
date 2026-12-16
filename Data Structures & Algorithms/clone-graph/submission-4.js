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

            const curNode = new Node(curr.val);
            map.set(curr, curNode);
            for (let neighbor of curr.neighbors) {
                curNode.neighbors.push(dfs(neighbor));
            }

            return curNode;
        };

        return dfs(node);
    }
}
