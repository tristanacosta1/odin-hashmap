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
                expect(() => hashMap.hash()).toThrow("Key must be a non-empty string.");
            });
            test("throws an error for non-string arguments", () => {
                expect(() => hashMap.hash(42)).toThrow("Key must be a non-empty string.");
                expect(() => hashMap.hash(null)).toThrow("Key must be a non-empty string.");
            });
            test("throws an error for empty strings", () => {
                expect(() => hashMap.hash("")).toThrow("Key must be a non-empty string.");
            });
        });
    });
});
