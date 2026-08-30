import HashMap from "./HashMap.js";

describe("HashMap", () => {
    describe("Initialization", () => {
        test("new HashMap instantiates successfully", () => {
            const hashMap = new HashMap();
            expect(hashMap).toBeInstanceOf(HashMap);
        });
    });
});
