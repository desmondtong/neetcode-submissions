class Solution:
    def rob(self, nums: List[int]) -> int:
        if len(nums) == 1:
            return nums[0]

        dp1 = [0] * (len(nums) + 1)
        dp1[1] = nums[0]
        for i in range(2, len(nums)):
            dp1[i] = max(dp1[i - 1], dp1[i - 2] + nums[i - 1])
        # print(dp1)

        dp2 = [0] * (len(nums) + 1)
        dp2[2] = nums[1]
        for i in range(3, len(nums) + 1):
            dp2[i] = max(dp2[i - 1], dp2[i - 2] + nums[i - 1])
        # print(dp2)

        return max(dp1[len(nums) - 1], dp2[len(nums)])
