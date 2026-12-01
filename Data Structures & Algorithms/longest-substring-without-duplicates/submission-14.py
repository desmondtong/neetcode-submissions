class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        if len(s) <= 1:
            return len(s)

        best = 0
        seen = set()

        l = 0
        for r in range(len(s)):
            while l <= r and s[r] in seen:
                seen.remove(s[l])
                l += 1

            seen.add(s[r])
            best = max(best, r - l + 1)

        return best