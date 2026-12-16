class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false

        let matches = 0;
        const s1Cnt = new Array(26).fill(0);
        const s2Cnt = new Array(26).fill(0);

        // first window count
        for (let i = 0; i < s1.length; i++) {
            s1Cnt[s1.charCodeAt(i) - 97]++;
            s2Cnt[s2.charCodeAt(i) - 97]++;
        }

        for (let i = 0; i < s1Cnt.length; i++) if (s1Cnt[i] == s2Cnt[i]) matches++;

        if (matches == 26) return true;

        for (let l = 1, r = l + s1.length - 1; l, r < s2.length; l++, r++) {
            // remove l-pointer counts
            const lIdx = s2.charCodeAt(l - 1) - 97;
            s2Cnt[lIdx]--;
            if (s1Cnt[lIdx] == s2Cnt[lIdx]) {
                matches++;
            } else if (s1Cnt[lIdx] == s2Cnt[lIdx] + 1) {
                matches--;
            }

            // add r-pointer counts
            const rIdx = s2.charCodeAt(r) - 97;
            s2Cnt[rIdx]++;
            if (s1Cnt[rIdx] == s2Cnt[rIdx]) {
                matches++;
            } else if (s1Cnt[rIdx] == s2Cnt[rIdx] - 1) {
                matches--;
            }

            if (matches == 26) return true;
        }

        return false;
    }
}
