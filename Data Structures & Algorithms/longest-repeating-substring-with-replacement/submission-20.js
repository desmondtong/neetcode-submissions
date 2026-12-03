class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const freq = new Map();
        let curMax = "";

        let best = 0;
        let l = 0;
        let r = 0;
        while (l <= r && r < s.length) {
            const curCount = (freq.get(s[r]) || 0) + 1;
            freq.set(s[r], curCount);
            curMax = (freq.get(curMax) || 0) > curCount ? curMax : s[r];
            // console.log({ l, r, curCount, curMax, freq });

            const subStrLen = r - l + 1;
            // console.log({ l, r, subStrLen }, freq.get(curMax));
            if (subStrLen - freq.get(curMax) > k) {
                freq.set(s[l], freq.get(s[l]) - 1);
                l++;
                r++;
                continue;
            }
            r++;
            best = Math.max(best, subStrLen);
            // console.log("==");
        }

        return best;
    }
}
