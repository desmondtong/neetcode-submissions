class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        taskCnt = list(Counter(tasks).values())
        heapq.heapify_max(taskCnt)
        # print(taskCnt)

        time = 0
        cooldownQ = deque()  # [...[remaining count, next "time" to be processed]]
        while taskCnt or cooldownQ:
            time += 1
            if taskCnt:
                cnt = heapq.heappop_max(taskCnt) - 1
                if cnt > 0:
                    cooldownQ.append([cnt, time + n])

            if cooldownQ and cooldownQ[0][1] == time:
                heapq.heappush_max(taskCnt, cooldownQ.popleft()[0])

        return time
