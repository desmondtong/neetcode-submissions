class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        if len(s1) > len(s2):
            return False

        s1Cnt = [0] * 26
        for c in s1:
            s1Cnt[ord(c) - 97] += 1

        # first window & matches
        matches = 0
        s2Cnt = [0] * 26
        for i in range(len(s1)):
            s2Cnt[ord(s2[i]) - 97] += 1
        for i in range(len(s1Cnt)):
            if s1Cnt[i] == s2Cnt[i]:
                matches += 1

        if matches == 26:
            return True

        # remaining windows
        l = 1
        r = l + len(s1) - 1
        while l < r and r < len(s2):
            # removing previous l pointer
            lIdx = ord(s2[l - 1]) - 97
            s2Cnt[lIdx] -= 1
            if s1Cnt[lIdx] == s2Cnt[lIdx]:
                matches += 1
            elif s1Cnt[lIdx] == s2Cnt[lIdx] + 1:
                matches -= 1

            # adding current r pointer
            rIdx = ord(s2[r]) - 97
            s2Cnt[rIdx] += 1
            if s1Cnt[rIdx] == s2Cnt[rIdx]:
                matches += 1
            elif s1Cnt[rIdx] == s2Cnt[rIdx] - 1:
                matches -= 1

            if matches == 26:
                return True

            l += 1
            r += 1
        
        return False
