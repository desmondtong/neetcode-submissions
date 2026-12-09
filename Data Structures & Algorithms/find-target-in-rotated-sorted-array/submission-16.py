class Solution:
    def search(self, nums: List[int], target: int) -> int:
        lo = 0
        hi = len(nums) - 1

        while lo < hi:
            mid = (lo + hi) // 2

            if nums[mid] > nums[hi]:
                lo = mid + 1
            else:
                hi = mid

        if target == nums[lo]:
            return lo

        if nums[lo] < target <= nums[-1]:
            hi = len(nums) - 1
            lo = lo + 1
        else:
            hi = lo - 1
            lo = 0

        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target:
                return mid

            if target > nums[mid]:
                lo = mid + 1
            else:
                hi = mid - 1

        return -1
