class DNode {
    constructor(key = null, val = null, prev = null, next = null) {
        this.key = key;
        this.val = val;
        this.prev = prev;
        this.next = next;
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.cap = capacity;
        this.map = new Map();

        this.left = new DNode("l");
        this.right = new DNode("r");
        this.left.next = this.right;
        this.right.prev = this.left;
    }

    _remove(node) {
        node.next.prev = node.prev;
        node.prev.next = node.next;
    }

    _insertToLast(node) {
        // btw node and prev
        const prev = this.right.prev;

        node.prev = prev;
        prev.next = node;

        // btw node and this.right
        node.next = this.right;
        this.right.prev = node;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (!this.map.has(key)) return -1;

        const node = this.map.get(key);
        this._remove(node);
        this._insertToLast(node);

        return node.val;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if (this.map.has(key)) {
            this._remove(this.map.get(key));
        }

        const newNode = new DNode(key, value);
        this._insertToLast(newNode);
        this.map.set(key, newNode);

        if (this.map.size > this.cap) {
            const leastUsed = this.left.next;
            this._remove(leastUsed);
            this.map.delete(leastUsed.key);
        }
    }
}
