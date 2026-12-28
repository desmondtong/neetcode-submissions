class Solution:
    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:
        indeg = [0] * numCourses
        adjList = [[] for i in range(numCourses)]

        # b before a
        for a, b in prerequisites:
            indeg[a] += 1
            adjList[b].append(a)

        q = deque([i for i in range(len(indeg)) if indeg[i] == 0])

        order = []
        while q:
            course = q.popleft()
            order.append(course)

            for c in adjList[course]:
                indeg[c] -= 1
                if indeg[c] == 0:
                    q.append(c)

        # print(order)
        return order if len(order) == numCourses else []