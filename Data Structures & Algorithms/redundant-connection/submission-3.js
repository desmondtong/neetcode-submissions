class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);

        const find = (x) => {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);
            }
            return parent[x];
        };

        for (let [a, b] of edges) {
            const [ra, rb] = [find(a), find(b)];
            if (ra == rb) return [a, b];
            parent[ra] = rb;
        }
    }
}
