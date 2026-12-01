class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        output = [1] * len(nums)

        prev = 1
        for i in range(1, len(nums)):
            output[i] = nums[i - 1] * prev
            prev = output[i]


        prev = 1
        for i in range(len(nums) - 2, -1, -1):
            cur = nums[i + 1] * prev
            prev = cur

            output[i] *= cur

        return output
