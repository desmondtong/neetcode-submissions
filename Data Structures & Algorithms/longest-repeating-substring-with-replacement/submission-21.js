class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        // l++ when subStrLen - maxFreq > k
        let map = new Map(); // freqCnt of cur window
        let best = 0;
        let maxFreq = 0;

        let l = 0;
        for (let r = 0; r < s.length; r++) {
            const rFreq = (map.get(s[r]) || 0) + 1;
            map.set(s[r], rFreq);
            maxFreq = Math.max(maxFreq, rFreq);

            const subStrLen = r - l + 1;
            if (subStrLen - maxFreq > k) {
                const lFreq = map.get(s[l]) - 1;
                map.set(s[l], lFreq);
                maxFreq = Math.max(maxFreq, lFreq);
                l++;
            } else {
                best = Math.max(best, subStrLen);
            }
        }

        return best
    }
}
