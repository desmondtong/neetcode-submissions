class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        freqMap = {}
        for num in nums:
            freqMap[num] = freqMap[num] + 1 if num in freqMap else 1

        # bucket sort
        bucket = [[] for _ in range(len(nums) + 1)]
        for num, freq in freqMap.items():
            bucket[freq].append(num)

        # get output
        res = []
        for i in range(len(bucket) - 1, -1, -1):
            if not bucket[i]:
                continue

            for num in bucket[i]:
                res.append(num)

            if len(res) == k:
                return res

        return res