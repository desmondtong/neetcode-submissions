class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        if len(s1) > len(s2):
            return False

        # first window char count
        s1Count = [0] * 26
        s2Count = [0] * 26
        for i in range(len(s1)):
            s1Count[ord(s1[i]) - 97] += 1
            s2Count[ord(s2[i]) - 97] += 1

        matches = 0
        for i in range(len(s1Count)):
            if s1Count[i] == s2Count[i]:
                matches += 1

        if matches == 26:
            return True

        for l, r in zip(range(1, len(s2)), range(1 + len(s1) - 1, len(s2))):
            # remove the l pointer char
            lIdx = ord(s2[l - 1]) - 97
            s2Count[lIdx] -= 1
            if s1Count[lIdx] == s2Count[lIdx]:
                matches += 1
            elif s1Count[lIdx] == s2Count[lIdx] + 1:
                matches -= 1

            # add the r pointer char
            rIdx = ord(s2[r]) - 97
            s2Count[rIdx] += 1
            if s1Count[rIdx] == s2Count[rIdx]:
                matches += 1
            elif s1Count[rIdx] == s2Count[rIdx] - 1:
                matches -= 1

            if matches == 26:
                return True

        return False
