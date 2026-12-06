class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);
        // console.log(intervals);

        let res = [intervals[0]];
        for (let i = 1; i < intervals.length; i++) {
            const prev = res[res.length - 1];
            const [curS, curE] = intervals[i];
            if (curS <= prev[1]) {
                prev[1] = Math.max(curE, prev[1]);
            } else {
                res.push(intervals[i]);
            }
        }

        return res;
    }
}
