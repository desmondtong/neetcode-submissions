class Twitter:
    def __init__(self):
        self.counter = 0
        self.followerMap = defaultdict(set)
        self.tweets = defaultdict(list)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.tweets[userId].append((self.counter, tweetId, userId))
        self.counter += 1

    def getNewsFeed(self, userId: int) -> List[int]:
        # add self into followerMap
        self.followerMap[userId].add(userId)

        # get latest tweets of all followee
        tweets = []
        for followeeId in self.followerMap[userId]:
            userTweets = self.tweets[followeeId]
            if not userTweets:
                continue

            lastIdx = len(userTweets) - 1
            counter, tweetId, userId = userTweets[lastIdx]

            heapq.heappush_max(tweets, (counter, tweetId, userId, lastIdx - 1))
        heapq.nlargest(10, tweets)

        # get 10 latest feed
        feed = []
        while tweets and len(feed) < 10:
            # print(tweets)
            counter, tweetId, userId, lastIdx = heapq.heappop_max(tweets)
            feed.append(tweetId)

            if lastIdx >= 0:
                counter, tweetId, userId = self.tweets[userId][lastIdx]
                heapq.heappush_max(tweets, (counter, tweetId, userId, lastIdx - 1))

        return feed

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId == followeeId:
            return

        self.followerMap[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followeeId not in self.followerMap[followerId]:
            return

        self.followerMap[followerId].remove(followeeId)
