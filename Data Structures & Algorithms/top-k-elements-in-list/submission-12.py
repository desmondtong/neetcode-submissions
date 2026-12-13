import heapq
from collections import Counter


class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        freqMap = Counter(nums)
        arr = [[v, k] for k, v in freqMap.items()]

        heapq.heapify_max(arr)

        res = []
        for i in range(k):
            v, num = heapq.heappop_max(arr)
            res.append(num)

        return res
