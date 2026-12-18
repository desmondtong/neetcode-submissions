class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        indegree = [0] * numCourses
        adjList = defaultdict(list)
        for a, b in prerequisites:
            indegree[a] += 1
            adjList[b].append(a)

        q = deque([i for i in range(len(indegree)) if indegree[i] == 0])
        order = []

        while q:
            course = q.popleft()
            order.append(course)

            for prereq in adjList.get(course, []):
                indegree[prereq] -= 1
                if indegree[prereq] == 0:
                    q.append(prereq)
        
        return True if len(order) == numCourses else False
