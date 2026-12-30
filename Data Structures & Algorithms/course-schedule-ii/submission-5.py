class Solution:
    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:
        indeg = [0] * numCourses
        adjList = [[] for i in range(numCourses)]

        # b before a
        for a, b in prerequisites:
            indeg[a] += 1
            adjList[b].append(a)

        print(indeg, adjList)

        q = deque([i for i in range(numCourses) if indeg[i] == 0])
        order = []
        while q:
            pre = q.popleft()
            order.append(pre)

            for course in adjList[pre]:
                indeg[course] -= 1
                if indeg[course] == 0:
                    q.append(course)

        return order if len(order) == numCourses else []
