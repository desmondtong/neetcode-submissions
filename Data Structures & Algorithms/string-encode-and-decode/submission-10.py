class Solution:
    def encode(self, strs: List[str]) -> str:
        encoded = ""
        for str in strs:
            encoded += f"{len(str)}#{str}"

        return encoded

    def decode(self, s: str) -> List[str]:
        res = []
        i = 0
        while i < len(s):
            # get the len of str
            sL = i
            while s[i] != "#":
                i += 1
            strLen = int(s[sL:i])
            # print(strLen)

            start = i + 1
            end = start + strLen
            res.append(s[start:end])

            i = end

        return res
