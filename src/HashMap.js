import Node from "./Node.js";

export default class HashMap {
    #capacity = 16;
    #buckets = new Array(this.#capacity).fill(null);
    #keyCounter = 0;
    #loadFactor = 0.75;

    hash(key) {
        if (typeof key !== "string" || key === "") {
            throw new Error("Key must be a non-empty string.");
        }
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.#capacity;
        }

        return hashCode;
    }
    set(key, value) {
        if (value === undefined) {
            throw new Error("Value cannot be undefined.");
        }
        const bucket = this.hash(key);
        let curr = this.#buckets[bucket];
        while (curr) {
            if (curr.key === key) {
                curr.value = value;
                return;
            }
            curr = curr.next;
        }
        const newNode = new Node(key, value);
        newNode.next = this.#buckets[bucket];
        this.#buckets[bucket] = newNode;
        this.#keyCounter++;
        if (this.#keyCounter / this.#capacity > this.#loadFactor) {
            this.grow();
        }
    }
    get(key) {
        const bucket = this.hash(key);
        let curr = this.#buckets[bucket];
        while (curr) {
            if (curr.key === key) {
                return curr.value;
            }
            curr = curr.next;
        }
        return null;
    }
    has(key) {
        const bucket = this.hash(key);
        let curr = this.#buckets[bucket];
        while (curr) {
            if (curr.key === key) {
                return true;
            }
            curr = curr.next;
        }
        return false;
    }
    remove(key) {
        const bucket = this.hash(key);
        let curr = this.#buckets[bucket];
        let prev;

        while (curr) {
            if (curr.key === key) {
                if (!prev) {
                    this.#buckets[bucket] = curr.next;
                } else {
                    prev.next = curr.next;
                }
                this.#keyCounter--;
                return true;
            }
            prev = curr;
            curr = curr.next;
        }
        return false;
    }
    length() {
        return this.#keyCounter;
    }
    clear() {
        this.#buckets = [this.#capacity];
        this.#keyCounter = 0;
    }
    keys() {
        if (!this.#keyCounter) {
            return [];
        }
        const keysArr = [];
        this.#buckets.forEach((el) => {
            while (el) {
                keysArr.push(el.key);
                el = el.next;
            }
        });
        return keysArr;
    }
    values() {
        if (!this.#keyCounter) {
            return [];
        }
        const valuesArr = [];
        this.#buckets.forEach((el) => {
            while (el) {
                valuesArr.push(el.value);
                el = el.next;
            }
        });
        return valuesArr;
    }
    entries() {
        if (!this.#keyCounter) {
            return [];
        }
        const entriesArr = [];
        this.#buckets.forEach((el) => {
            while (el) {
                entriesArr.push([el.key, el.value]);
                el = el.next;
            }
        });
        return entriesArr;
    }
    grow() {
        this.#capacity = this.#capacity * 2;
        const entriesArr = this.entries();
        this.#buckets = new Array(this.#capacity);
        this.#keyCounter = 0;
        entriesArr.forEach((el) => {
            this.set(el[0], el[1]);
        });
    }
    getCapacity() {
        return this.#capacity;
    }
    getBuckets() {
        return this.#buckets.length;
    }
}
