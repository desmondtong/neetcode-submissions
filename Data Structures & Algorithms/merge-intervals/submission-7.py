class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])

        out = [intervals[0]]
        for i in range(1, len(intervals)):
            prevS, prevE = out[-1]
            curS, curE = intervals[i]

            if curS <= prevE:
                out[-1][1] = max(prevE, curE)
            else:
                out.append(intervals[i])

        return out
