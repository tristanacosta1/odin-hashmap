import HashMap from "./HashMap.js";

const hashMap = new HashMap();

hashMap.set("apple", "red");
hashMap.set("banana", "yellow");
hashMap.set("carrot", "orange");
hashMap.set("dog", "brown");
hashMap.set("elephant", "gray");
hashMap.set("frog", "green");
hashMap.set("grape", "purple");
hashMap.set("hat", "black");
hashMap.set("ice cream", "white");
hashMap.set("jacket", "blue");
hashMap.set("kite", "pink");
hashMap.set("lion", "golden");

console.log("Length before growth:", hashMap.length());

hashMap.set("apple", "dark red");
console.log("Updated apple value:", hashMap.get("apple"));
console.log("Length after overwrite:", hashMap.length());

hashMap.set("moon", "silver");
console.log("Length after adding 13th item:", hashMap.length());

hashMap.set("moon", "bright silver");
console.log("Updated moon value after expansion:", hashMap.get("moon"));
console.log("Length after post-expansion overwrite:", hashMap.length());

console.log("Has 'banana':", hashMap.has("banana"));
console.log("Get 'banana':", hashMap.get("banana"));
console.log("Has 'nonexistent':", hashMap.has("nonexistent"));
console.log("Get 'nonexistent':", hashMap.get("nonexistent"));

console.log("Remove 'frog':", hashMap.remove("frog"));
console.log("Has 'frog' after removal:", hashMap.has("frog"));
console.log("Length after removal:", hashMap.length());

console.log("Keys:", hashMap.keys());
console.log("Values:", hashMap.values());
console.log("Entries:", hashMap.entries());

hashMap.clear();
console.log("Length after clear():", hashMap.length());
console.log("Keys after clear():", hashMap.keys());
