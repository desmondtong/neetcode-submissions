class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const bucket1 = new Array(26).fill(0);
        for (const c of s) bucket1[c.charCodeAt(0) - 97]++;

        const bucket2 = new Array(26).fill(0);
        for (const c of t) bucket2[c.charCodeAt(0) - 97]++;

        return bucket1.join("_") == bucket2.join("_")
    }
}
