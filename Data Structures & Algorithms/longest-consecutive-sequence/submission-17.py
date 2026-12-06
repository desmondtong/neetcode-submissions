class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        uniqueNums = set(nums)

        best = 0
        for num in uniqueNums:
            # find the smallest num of the seq
            if (num - 1) in uniqueNums:
                continue

            # start counting length
            length = 1
            while (num + length) in uniqueNums:
                length += 1
            best = max(best, length)
        

        return best