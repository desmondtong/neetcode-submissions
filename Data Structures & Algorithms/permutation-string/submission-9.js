class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const s1Cnt = new Array(26).fill(0);
        for (const c of s1) s1Cnt[c.charCodeAt(0) - 97]++;
        // console.log(s1Cnt);

        // initialised matches & s2Cnt
        const s2Cnt = new Array(26).fill(0);
        let matches = 0;
        for (let i = 0; i < s1.length; i++) {
            const idx = s2.charCodeAt(i) - 97;
            s2Cnt[s2.charCodeAt(i) - 97]++;
        }
        for (let i = 0; i < s1Cnt.length; i++) if (s1Cnt[i] == s2Cnt[i]) matches++;
        if (matches == 26) return true;

        // console.log("initial", { s2Cnt, s1Cnt, matches });

        for (let l = 1, r = l + s1.length - 1; r < s2.length; l++, r++) {
            // console.log({ l, r });
            // remove previous l pointer
            const lIdx = s2.charCodeAt(l - 1) - 97;
            s2Cnt[lIdx]--;
            if (s1Cnt[lIdx] == s2Cnt[lIdx]) {
                matches++;
            } else if (s1Cnt[lIdx] == s2Cnt[lIdx] + 1) {
                matches--;
            }
            // console.log({ s2Cnt, s1Cnt, matches });

            // add current r pointer
            const rIdx = s2.charCodeAt(r) - 97;
            s2Cnt[rIdx]++;
            if (s1Cnt[rIdx] == s2Cnt[rIdx]) {
                matches++;
            } else if (s1Cnt[rIdx] == s2Cnt[rIdx] - 1) {
                matches--;
            }
            // console.log({ matches });

            if (matches == 26) return true;
        }

        return false;
    }
}
