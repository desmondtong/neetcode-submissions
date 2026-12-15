class Twitter:
    def __init__(self):
        self.counter = 0
        self.followersMap = defaultdict(set)  # followerId: {...followeeId}
        self.userTweets = defaultdict(list)  # userId: [..(self.counter, tweetId)]

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.counter += 1
        self.userTweets[userId].append((self.counter, tweetId))

    def getNewsFeed(self, userId: int) -> List[int]:
        maxPost = 10
        self.followersMap[userId].add(userId)  # to include user itself

        # get latest tweet from each user
        maxHeap = []
        for userId in self.followersMap[userId]:
            tweets = self.userTweets[userId]
            if not tweets:
                continue

            lastIdx = len(tweets) - 1
            time, tweetId = tweets[lastIdx]
            maxHeap.append((time, tweetId, userId, lastIdx - 1))

        maxHeap = heapq.nlargest(10, maxHeap)
        print("getNewsFeed", maxHeap)

        # construct feeds list
        feeds = []
        while len(feeds) < 10 and maxHeap:
            time, tweetId, userId, lastIdx = heapq.heappop_max(maxHeap)

            feeds.append(tweetId)

            if lastIdx < 0:
                continue

            time, tweetId = self.userTweets[userId][lastIdx]
            heapq.heappush_max(maxHeap, (time, tweetId, userId, lastIdx - 1))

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
