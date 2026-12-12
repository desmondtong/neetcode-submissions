import heapq


class Solution:
    def lastStoneWeight(self, stones: List[int]) -> int:
        arr = stones

        while len(arr) > 1:
            remaining = []
            minHeap = []
            heapq.heapify(minHeap)

            # get 2 heaviest
            for stone in arr:
                if len(minHeap) < 2:
                    heapq.heappush(minHeap, stone)
                else:
                    if stone > minHeap[0]:
                        remaining.append(heapq.heappop(minHeap))
                        heapq.heappush(minHeap, stone)
                    else:
                        remaining.append(stone)

            # calc the new weight from 2 heaviest
            x, y = heapq.heappop(minHeap), heapq.heappop(minHeap)
            newWeight = y - x if x < y else None

            # prep for next loop
            if newWeight:
                remaining.append(newWeight)
            arr = remaining

        return arr[0] if len(arr) else 0
