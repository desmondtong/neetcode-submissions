class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        best = 0
        maxFreq = 0
        map = {}

        l = 0
        for r in range(len(s)):
            sFreq = map.get(s[r], 0) + 1
            map[s[r]] = sFreq
            maxFreq = max(maxFreq, sFreq)

            subStrLen = r - l + 1
            if subStrLen - maxFreq > k:
                lFreq = map.get(s[l]) - 1
                map[s[l]] = lFreq
                maxFreq = max(maxFreq, lFreq)
                l += 1
            else:
                best = max(best, subStrLen)

        return best