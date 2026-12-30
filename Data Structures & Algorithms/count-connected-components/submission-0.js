class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        const adjList = Array.from({ length: n }, () => []);
        for (let [a, b] of edges) {
            adjList[a].push(b);
            adjList[b].push(a);
        }
        console.log(adjList);

        const dfs = (node) => {
            seen.add(node);
            const neighbours = adjList[node];

            for (let n of neighbours) if (!seen.has(n)) dfs(n);
        };

        let count = 0;
        let seen = new Set();
        for (let i = 0; i < n; i++) {
            if (!seen.has(i)) {
                count++;
                dfs(i);
            }
        }

        return count;
    }
}
