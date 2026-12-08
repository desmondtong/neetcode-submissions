class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const s1Count = new Array(26).fill(0);
        for (const c of s1) s1Count[c.charCodeAt(0) - 97]++;

        // count for first window
        const s2Count = new Array(26).fill(0);
        for (let i = 0; i < s1.length; i++) s2Count[s2.charCodeAt(i) - 97]++;

        let matches = 0;
        for (let i = 0; i < s1Count.length; i++) if (s1Count[i] == s2Count[i]) matches++;

        console.log({ s1Count, s2Count, matches });
        if (matches == 26) return true;

        // continue the rest
        let l = 1;
        let r = l + s1.length - 1;
        while (l < r && r < s2.length) {
            // remove previous l pointer
            const lIdx = s2.charCodeAt(l - 1) - 97;
            s2Count[lIdx]--;
            if (s1Count[lIdx] == s2Count[lIdx]) {
                matches++;
            } else if (s1Count[lIdx] == s2Count[lIdx] + 1) {
                matches--;
            }

            // add current r pointer
            const rIdx = s2.charCodeAt(r) - 97;
            s2Count[rIdx]++;
            if (s1Count[rIdx] == s2Count[rIdx]) {
                matches++;
            } else if (s1Count[rIdx] == s2Count[rIdx] - 1) {
                matches--;
            }

            if (matches == 26) return true;

            l++;
            r++;
        }

        return false;
    }
}
