export default class HashMap {
    #capacity = 16;
    #buckets = [this.#capacity];
    #keyCounter = 0;
    #loadFactor = 0.75;

    hash(key) {
        if (typeof key !== "string" || key === "") {
            throw new Error("Key must be a non-empty string.");
        }
    }
}
