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
        const dfs = (node) => {
            if (map.has(node.val)) return map.get(node.val);

            const curNode = new Node(node.val);
            map.set(node.val, curNode);
            for (let nd of node?.neighbors ?? []) {
                const n = dfs(nd);
                // console.log("n", n);
                if (n) curNode.neighbors.push(n);
            }

            // console.log("node.val", node.val, map.get(node.val));
            return map.get(node.val);
        };

        return dfs(node);
    }
}
