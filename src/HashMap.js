export default class HashMap {
    #capacity = 16;
    #buckets = [this.#capacity];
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
    }
}
