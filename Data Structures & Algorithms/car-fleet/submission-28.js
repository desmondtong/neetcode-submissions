class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const postTime = position.map((item, idx) => [item, (target - item) / speed[idx]]);
        postTime.sort((a, b) => b[0] - a[0]);
        // console.log({ postTime });

        let st = [];
        let count = 0;
        for (const [post, speed] of postTime) {
            while (st.length && speed > st.at(-1)[1]) st.pop();
            if (st.length == 0) count++;

            st.push([post, speed]);
        }

        return count;
    }
}
