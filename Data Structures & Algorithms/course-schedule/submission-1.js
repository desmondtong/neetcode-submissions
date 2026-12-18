class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        // edge to adjList
        const adjList = new Map();
        const indegree = new Array(numCourses).fill(0);
        for (let [a, b] of prerequisites) {
            indegree[a]++;

            if (!adjList.has(b)) adjList.set(b, []);
            adjList.get(b).push(a);
        }
        // console.log({ indegree, adjList });

        const order = [];
        const q = [];
        for (let i = 0; i < indegree.length; i++) if (indegree[i] == 0) q.push(i);

        let head = 0;
        while (head < q.length) {
            const course = q[head++];
            order.push(course);

            // get neighbours courses and indegree--
            for (const prerequisite of adjList.get(course) ?? []) {
                indegree[prerequisite]--;
                if (indegree[prerequisite] == 0) q.push(prerequisite);
            }
        }
        // console.log({ order });

        return order.length == numCourses ? true : false;
    }
}
