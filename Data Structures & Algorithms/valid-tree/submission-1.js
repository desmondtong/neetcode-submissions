class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {
        if (edges.length != n - 1) return false;

        const adjList = Array.from({ length: n }, () => []);
        for (let [a, b] of edges) {
            adjList[a].push(b);
            adjList[b].push(a);
        }

        // console.log(adjList);
        const seen = new Set();
        const dfs = (node) => {
            seen.add(node);
            for (let neighbour of adjList[node]) {
                if (!seen.has(neighbour)) dfs(neighbour);
            }
        };
        dfs(0);
        // console.log(seen);

        return seen.size == n;
    }
}
