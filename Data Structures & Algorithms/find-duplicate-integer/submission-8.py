class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        slow = nums[0]
        fast = nums[nums[0]]
        while slow != fast:
            slow = nums[slow]
            fast = nums[nums[fast]]
        
        repeated = 0
        while repeated != slow:
            repeated = nums[repeated]
            slow = nums[slow]
        
        return repeated
