class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encoded = "";
        for (const str of strs) {
            encoded += `${str.length}#${str}`;
        }
        console.log({ encoded });

        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let res = [];

        let i = 0;
        while (i < str.length) {
            let len = "";
            while (str[i] != "#") {
                len += str[i];
                i++;
            }

            const s = i + 1;
            const e = s + Number(len);
            res.push(str.slice(s, e));

            i = e;
        }

        return res;
    }
}
