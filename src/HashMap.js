export default class HashMap {
    #capacity = 16;
    #buckets = [this.#capacity];
    #keyCounter = 0;
    #loadFactor = 0.75;
}
