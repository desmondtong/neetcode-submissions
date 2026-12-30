class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
        const findParent = (x) => {
            if (parent[x] != x) {
                parent[x] = findParent(parent[x]);
            }

            return parent[x];
        };

        for (let [a, b] of edges) {
            // union(a,b)
            const [ra, rb] = [findParent(a), findParent(b)];
            if (ra === rb) return [a, b];
            parent[ra] = rb;
        }
    }
}
