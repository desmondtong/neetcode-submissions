import heapq


class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        maxHeap = []

        # push: at most processing maxHeap of length k each loop --> O log k
        # pop: at most processing maxHeap of length k each loop --> O log k
        # overall: O (n log k)
        for x, y in points:
            dist = x**2 + y**2
            heapq.heappush_max(maxHeap, (dist, x, y))

            if len(maxHeap) > k:
                heapq.heappop_max(maxHeap)

        return [[x, y] for _, x, y in maxHeap]
