class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])

        out = [intervals[0]]
        for i in range(1,len(intervals)):
            prev = out[-1]
            curS, curE = intervals[i]
            if curS <= prev[1]:
                prev[1] = max(curE, prev[1])
            else:
                out.append(intervals[i])
        
        return out
