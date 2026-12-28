class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const adjList = Array.from({ length: numCourses }, () => []);
        const indeg = new Array(numCourses).fill(0);

        // b before a
        for (const [a, b] of prerequisites) {
            indeg[a]++;
            adjList[b].push(a);
        }
        // console.log({ indeg, adjList });

        // check order
        const q = [];
        for (let i = 0; i < indeg.length; i++) {
            if (indeg[i] == 0) q.push(i);
        }

        // const order = [];
        let head = 0;
        while (head < q.length) {
            // console.log({ q });
            const course = q[head++];
            // order.push(course);

            // get the dependents of this course
            for (const d of adjList[course]) {
                indeg[d]--;

                if (indeg[d] == 0) q.push(d);
            }
        }
        // console.log({ order });

        return q.length == numCourses ? q : [];
    }
}
