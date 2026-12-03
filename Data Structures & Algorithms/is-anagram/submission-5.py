class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        bucket1 = [0] * 26
        for c in s:
            bucket1[ord(c) - 97] += 1

        bucket2 = [0] * 26
        for c in t:
            bucket2[ord(c) - 97] += 1

        return tuple(bucket1) == tuple(bucket2)
