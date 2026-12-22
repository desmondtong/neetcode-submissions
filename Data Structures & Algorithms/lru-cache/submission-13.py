class DNode:
    def __init__(self, key=None, val=None, prev=None, next=None):
        self.key = key
        self.val = val
        self.prev = prev
        self.next = next


class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}

        self.left = DNode()
        self.right = DNode()
        self.left.next = self.right
        self.right.prev = self.left

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _insertToLast(self, node):
        # btw node and prev
        prev = self.right.prev
        prev.next = node
        node.prev = prev

        # btw node and self.right
        node.next = self.right
        self.right.prev = node

    def get(self, key: int) -> int:
        if not key in self.map:
            return -1

        node = self.map[key]
        self._remove(node)
        self._insertToLast(node)

        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            self._remove(self.map[key])

        newNode = DNode(key, value)
        self._insertToLast(newNode)
        self.map[key] = newNode

        if len(self.map) > self.cap:
            leastUse = self.left.next
            self._remove(leastUse)
            del self.map[leastUse.key]
