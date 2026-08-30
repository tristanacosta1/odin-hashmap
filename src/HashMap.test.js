import HashMap from "./HashMap.js";

describe("HashMap", () => {
    describe("Initialization", () => {
        test("new HashMap instantiates successfully", () => {
            const hashMap = new HashMap();
            expect(hashMap).toBeInstanceOf(HashMap);
        });
    });

    describe("hash(key)", () => {
        describe("Error Handling", () => {
            test("throws an error if no arguments are provided", () => {
                const hashMap = new HashMap();
                expect(() => hashMap.hash()).toThrow("Key must be a string.");
            });
            test("throws an error for non-string arguments", () => {
                const hashMap = new HashMap();
                expect(() => hashMap.hash(42)).toThrow("Key must be a string.");
                expect(() => hashMap.hash(null)).toThrow("Key must be a string.");
            });
        });
    });
});
