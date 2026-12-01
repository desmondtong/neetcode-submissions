class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if (s.length <= 1) return s.length;

        let seen = new Set();
        let best = 1;

        let l = 0;
        seen.add(s[l]);
        for (let r = 1; r < s.length; r++) {
            // console.log({ seen });
            if (!seen.has(s[r])) {
                seen.add(s[r]);
                best = Math.max(best, r - l + 1);
                // console.log({ l, r, best });
            } else {
                while (l < r && s[l] != s[r]) {
                    seen.delete(s[l]);
                    l++;
                }
                l++;
                // console.log("got same", { l, r });
            }
        }

        return best;
    }
}
5;
