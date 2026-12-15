const assert = require("node:assert/strict");
const capitalize = require("../utils/strings");

assert.equal(capitalize("hello"), "Hello");
assert.equal(capitalize("HELLO"), "Hello");
assert.equal(capitalize("hELLO WORLD"), "Hello world");
assert.equal(capitalize(""), "");
assert.equal(capitalize(null), null);
