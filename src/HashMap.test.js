import HashMap from "./HashMap.js";

describe("HashMap", () => {
    let hashMap;

    beforeEach(() => {
        hashMap = new HashMap();
    });

    describe("Initialization", () => {
        test("new hash map instantiates successfully", () => {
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
        describe("Valid Inputs", () => {
            test("generates expected hash codes for given strings", () => {
                expect(hashMap.hash("foo")).toBe(6);
                expect(hashMap.hash("bar")).toBe(3);
            });
            test("returns the same hash codes for the same strings", () => {
                expect(hashMap.hash("foo")).toBe(6);
                expect(hashMap.hash("foo")).toBe(6);
            });
            test("returns different hash codes for anagrams", () => {
                expect(hashMap.hash("foobar")).not.toBe(hashMap.hash("barfoo"));
            });
        });
    });

    describe("set(key, value)", () => {
        describe("Error Handling", () => {
            test("throws an error for undefined values", () => {
                expect(() => hashMap.set("foo")).toThrow("Value cannot be undefined.");
            });
        });
        describe("Valid Inputs", () => {
            test("creates a new key-value pair", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.get("foo")).toBe("bar");
            });
            test("overwrites value if key exists", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.get("foo")).toBe("bar");
                hashMap.set("foo", "foo");
                expect(hashMap.get("foo")).toBe("foo");
                expect(hashMap.length()).toBe(1);
            });
            test("increments keyCounter if entry added", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.length()).toBe(1);
            });
            test("triggers grow method if load factor is exceeded", () => {
                const initialCap = hashMap.getCapacity();
                const totalEntries = 13;
                for (let i = 0; i < totalEntries; i++) {
                    hashMap.set(`key-${i}`, `value-${i}`);
                }

                expect(hashMap.getCapacity()).toBe(initialCap * 2);
            });
        });
    });

    describe("get(key)", () => {
        describe("Valid Inputs", () => {
            test("returns value if key exists", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.get("foo")).toBe("bar");
            });
            test("returns null if key does not match", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.get("bar")).toBeNull();
            });
        });
    });

    describe("has(key)", () => {
        describe("Valid Inputs", () => {
            test("returns true if key exists", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.has("foo")).toBe(true);
            });
            test("returns false if key does not exist", () => {
                expect(hashMap.has("foo")).toBe(false);
            });
        });
    });

    describe("remove(key)", () => {
        describe("Valid Inputs", () => {
            test("returns true and removes entry if key exists", () => {
                hashMap.set("foo", "bar");
                expect(hashMap.remove("foo")).toBe(true);
                expect(hashMap.has("foo")).toBe(false);
            });
            test("returns false if key does not exist", () => {
                expect(hashMap.remove("foo")).toBe(false);
            });
            test("decrements keyCounter when removing entries", () => {
                hashMap.set("foo", "bar");
                hashMap.set("bar", "foo");
                hashMap.remove("bar");
                expect(hashMap.length()).toBe(1);
            });
        });
    });

    describe("length()", () => {
        test("returns 0 if the hash map has no entries", () => {
            expect(hashMap.length()).toBe(0);
        });
    });

    describe("clear()", () => {
        test("removes all entries in hashmap", () => {
            hashMap.set("foo", "bar");
            hashMap.set("bar", "foo");
            hashMap.clear();
            expect(hashMap.has("foo")).toBe(false);
            expect(hashMap.has("bar")).toBe(false);
            expect(hashMap.length()).toBe(0);
        });
    });

    describe("keys()", () => {
        test("returns an empty array on an empty hash map", () => {
            expect(hashMap.keys()).toStrictEqual([]);
        });
        test("returns an array of the keys on a non-empty hash map", () => {
            hashMap.set("foo", "bar");
            hashMap.set("bar", "foo");
            hashMap.set("foobar", "barfoo");
            expect(hashMap.length()).toBe(3);
            expect(hashMap.keys()).toEqual(expect.arrayContaining(["foo", "bar", "foobar"]));
        });
    });

    describe("values()", () => {
        test("returns an empty array on an empty hash map", () => {
            expect(hashMap.values()).toStrictEqual([]);
        });
        test("returns an array of the values on a non-empty hash map", () => {
            hashMap.set("foo", "bar");
            hashMap.set("bar", "foo");
            hashMap.set("foobar", "barfoo");
            expect(hashMap.length()).toBe(3);
            expect(hashMap.values()).toEqual(expect.arrayContaining(["bar", "foo", "barfoo"]));
        });
    });

    describe("entries()", () => {
        test("returns an empty array on an empty hash map", () => {
            expect(hashMap.entries()).toStrictEqual([]);
        });
        test("returns an array of the entries on a non-empty hash map", () => {
            hashMap.set("foo", "bar");
            hashMap.set("bar", "foo");
            hashMap.set("foobar", "barfoo");
            expect(hashMap.length()).toBe(3);
            expect(hashMap.entries()).toEqual(
                expect.arrayContaining([
                    ["foo", "bar"],
                    ["bar", "foo"],
                    ["foobar", "barfoo"],
                ])
            );
        });
    });

    describe("grow()", () => {
        test("doubles capacity upon trigger", () => {
            const initialCap = hashMap.getCapacity();
            hashMap.grow();
            expect(hashMap.getCapacity()).toBe(initialCap * 2);
        });
        test("uses new capacity as new buckets size", () => {
            hashMap.grow();
            expect(hashMap.getBuckets()).toBe(hashMap.getCapacity());
        });
        test("retains existing entries upon growing", () => {
            hashMap.set("foo", "bar");
            hashMap.set("bar", "foo");
            hashMap.grow();
            expect(hashMap.get("foo")).toBe("bar");
            expect(hashMap.has("foo")).toBe(true);
            expect(hashMap.get("bar")).toBe("foo");
            expect(hashMap.has("bar")).toBe(true);
        });
    });

    describe("getCapacity()", () => {
        test("returns the capacity of the hash map", () => {
            expect(hashMap.getCapacity()).toBe(16);
        });
    });

    describe("getBuckets()", () => {
        test("returns the buckets size of the hash map", () => {
            expect(hashMap.getBuckets()).toBe(16);
        });
    });
});
