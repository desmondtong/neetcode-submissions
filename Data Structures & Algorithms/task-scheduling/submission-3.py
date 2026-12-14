class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        taskCnt = list(Counter(tasks).values())
        heapq.heapify_max(taskCnt)

        nos = 0
        cooldown = deque()  # (remaining_cnt, nos for next task to be processed)
        while taskCnt or cooldown:
            nos += 1

            if taskCnt:
                cnt = heapq.heappop_max(taskCnt) - 1
                if cnt > 0:
                    cooldown.append((cnt, nos + n))

            if cooldown and cooldown[0][1] == nos:
                heapq.heappush_max(taskCnt, cooldown.popleft()[0])

        return nos
