class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {
        if (edges.length != n - 1) return false;

        const parent = Array.from({ length: n }, (_, i) => i);
        const find = (x) => {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);
            }
            return parent[x];
        };

        for (let [a, b] of edges) {
            const [ra, rb] = [find(a), find(b)];
            if (ra == rb) return false; // cycle detected
            parent[ra] = rb;
        }

        return true;
    }
}
