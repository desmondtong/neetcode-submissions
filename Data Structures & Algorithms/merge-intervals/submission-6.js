class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);
        let out = [intervals[0]];
        for (let i = 1; i < intervals.length; i++) {
            let [prevS, prevE] = out.at(-1);
            const [curS, curE] = intervals[i];

            if (curS <= prevE) {
                out.at(-1)[1] = Math.max(prevE, curE);
            } else {
                out.push(intervals[i]);
            }
        }

        return out;
    }
}
