class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        cars = [[position[i], (target - position[i]) / speed[i]] for i in range(len(position))]
        cars.sort(key=lambda x: -x[0])

        count = 0
        st = []
        for i in range(len(cars)):
            while st and cars[i][1] > st[-1][1]:
                st.pop()

            if len(st) == 0:
                count += 1

            st.append(cars[i])

        return count