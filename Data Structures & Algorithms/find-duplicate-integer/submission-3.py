class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        # find meeting point - like how we find cycled linked list
        slow = nums[0]
        fast = nums[nums[0]]
        while slow != fast:
            slow = nums[slow]
            fast = nums[nums[fast]]

        # find repeated - another tail starts from 0 + starts from meeting point
        rep = 0
        while rep != slow:
            slow = nums[slow]
            rep = nums[rep]

        return rep
        