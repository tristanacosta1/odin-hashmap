import HashMap from "./HashMap.js";

describe("HashMap", () => {
    let hashMap;

    beforeEach(() => {
        hashMap = new HashMap();
    });

    describe("Initialization", () => {
        test("new HashMap instantiates successfully", () => {
            expect(hashMap).toBeInstanceOf(HashMap);
        });
    });

    describe("hash(key)", () => {
        describe("Error Handling", () => {
            test("throws an error if no arguments are provided", () => {
                expect(() => hashMap.hash()).toThrow("Key must be a string.");
            });
            test("throws an error for non-string arguments", () => {
                expect(() => hashMap.hash(42)).toThrow("Key must be a string.");
                expect(() => hashMap.hash(null)).toThrow("Key must be a string.");
            });
            test("throws an error for empty strings", () => {
                expect(() => hashMap.hash("")).toThrow("Key can't be an empty string.");
            });
        });
    });
});
