import Node from "./Node.js";

describe("Node", () => {
    describe("Initialization", () => {
        test("sets passed key and value with a default null next pointer", () => {
            const node = new Node("foo", "bar");
            expect(node.key).toBe("foo");
            expect(node.value).toBe("bar");
            expect(node.next).toBeNull();
        });
    });
});
