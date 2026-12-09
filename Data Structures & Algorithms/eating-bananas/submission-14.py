import math


class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        lo = 1
        hi = max(piles)

        while lo < hi:
            mid = (lo + hi) // 2

            timeSpent = [math.ceil(pile / mid) for pile in piles]
            if sum(timeSpent) > h:
                lo = mid + 1
            else:
                hi = mid

        return lo
