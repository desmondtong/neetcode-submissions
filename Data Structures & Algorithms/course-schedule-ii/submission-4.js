class Solution {
    /**
     * @param {number} numpres
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const indeg = new Array(numCourses).fill(0);
        const adjList = Array.from({ length: numCourses }, () => []);

        // b before a
        for (let [a, b] of prerequisites) {
            indeg[a]++;
            adjList[b].push(a);
        }

        let q = []; // with indeg == 0
        for (let i = 0; i < numCourses; i++) {
            if (indeg[i] == 0) q.push(i);
        }
        // console.log(indeg, adjList);
        // console.log(q);

        let order = [];
        while (q.length) {
            const pre = q.pop();
            order.push(pre);

            for (const course of adjList[pre]) {
                indeg[course]--;

                if (indeg[course] == 0) q.push(course);
            }
        }

        // console.log(order);
        return order.length == numCourses ? order : [];
    }
}
