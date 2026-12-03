import json


class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        map = {}

        for str in strs:
            bucket = [0] * 26
            for c in str:
                bucket[ord(c[0]) - 97] += 1
            bucketStr = json.dumps(bucket)

            if bucketStr in map:
                map[bucketStr].append(str)
            else:
                map[bucketStr] = [str]

        return list(map.values())