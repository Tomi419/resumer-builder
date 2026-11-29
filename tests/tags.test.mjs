import { test } from "node:test";
import assert from "node:assert/strict";
import { FiltersData, initialTags } from "../src/utils/tags.js";

test("there is one filter per tag", () => {
  assert.equal(FiltersData.length, initialTags.length);
});

test("every filter value is a tag that templates can carry", () => {
  for (const f of FiltersData) {
    assert.ok(initialTags.includes(f.value), `${f.value} is not a template tag`);
    assert.equal(f.label, f.value);
  }
});

test("filter ids and tags are unique", () => {
  assert.equal(new Set(FiltersData.map((f) => f.id)).size, FiltersData.length);
  assert.equal(new Set(initialTags).size, initialTags.length);
});
