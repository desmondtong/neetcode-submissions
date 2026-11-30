class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:

        map = {}
        for num in nums:
            map[num] = map.get(num) + 1 if num in map else 1

        # bucket sort - bucket reprensents frequencies
        buckets = [[] for _ in range(len(nums) + 1)]
        for num, freq in map.items():
            buckets[freq].append(num)
        # print(buckets)

        res = []
        for i in range(len(nums), -1, -1):
            for num in buckets[i]:
                res.append(num)
                if len(res) == k:
                    return res

        return res