import heapq


class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        maxHeap = [(x**2 + y**2, x, y) for x, y in points]
        heapq.heapify_max(maxHeap)

        while len(maxHeap) > k:
            heapq.heappop_max(maxHeap)

        return [[x, y] for _, x, y in maxHeap]
