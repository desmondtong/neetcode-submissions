class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        taskCnt = list(Counter(tasks).values())
        heapq.heapify_max(taskCnt)

        cooldownQ = deque()  # [...[remaining cnt, next "time" to be processed]]
        time = 0
        while cooldownQ or taskCnt:
            time += 1

            if taskCnt:
                cnt = heapq.heappop_max(taskCnt) - 1
                if cnt:
                    cooldownQ.append([cnt, time + n])

            if cooldownQ and cooldownQ[0][1] == time:
                heapq.heappush_max(taskCnt, cooldownQ.popleft()[0])

        return time