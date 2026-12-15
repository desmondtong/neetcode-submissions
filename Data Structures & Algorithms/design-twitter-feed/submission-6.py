class Twitter:
    def __init__(self):
        self.counter = 0
        self.followersMap = defaultdict(set)  # followerId: {...followeeId}
        self.userToFeed = {}  # (userId, [maxHeap tweetsId])

        self.maxHeap = []

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.counter += 1
        heapq.heappush_max(self.maxHeap, (self.counter, tweetId, userId))

    def getNewsFeed(self, userId: int) -> List[int]:
        maxPost = 10
        followeeSet = self.followersMap.get(userId, set())
        userIdSet = {userId}.union(followeeSet)

        feeds = []
        posts = self.maxHeap.copy()
        while len(feeds) < maxPost and posts:
            ts, tweetId, userId = heapq.heappop_max(posts)
            if userId in userIdSet:
                feeds.append(tweetId)

        # print("feeds", feeds)
        return feeds

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId == followeeId:
            return

        self.followersMap[followerId].add(followeeId)
        # print("follow:", self.followersMap)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followeeId not in self.followersMap[followerId]:
            return

        self.followersMap[followerId].remove(followeeId)
        # print("unfollow:", self.followersMap)
