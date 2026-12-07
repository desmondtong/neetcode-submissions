class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        # calc time for each car
        # speed = distance/time ; time = distance/speed
        timePos = [[(target - pos) / v, pos] for pos, v in zip(position, speed)]

        # sort based on nearest to furtherst from destination
        timePos.sort(key=lambda x: -x[1])
        # print(timePos)

        st = []
        nos = 0
        for i in range(len(timePos)):
            # if cur pos has time shorter than previous pos (nearer to destination), then will form fleet
            while st and timePos[i][0] > timePos[st[-1]][0]:
                st.pop()

            if len(st) == 0:
                nos += 1

            st.append(i)

        return nos
