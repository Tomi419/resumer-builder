import { test } from "node:test";
import assert from "node:assert/strict";
import { filterTemplates, matchesSearch } from "../src/utils/search.js";
import { FiltersData } from "../src/utils/tags.js";

const templates = [
  { _id: "1", title: "Clean Tech", tags: ["Software Engineer", "Data Scientist"] },
  { _id: "2", title: "Classic", tags: ["HR Manager"] },
  { _id: "3", title: "Studio", tags: ["Graphic Designer", "UI/UX Designer"] },
];

test("an empty or blank term keeps every template", () => {
  assert.equal(filterTemplates(templates, "").length, 3);
  assert.equal(filterTemplates(templates, "   ").length, 3);
  assert.equal(filterTemplates(templates, undefined).length, 3);
});

test("matching is a case-insensitive substring of a tag or the title", () => {
  assert.deepEqual(filterTemplates(templates, "designer").map((t) => t._id), ["3"]);
  assert.deepEqual(filterTemplates(templates, "clean").map((t) => t._id), ["1"]);
});

test("letters in the wrong order do not match", () => {
  // The previous matcher only checked that every letter appeared somewhere,
  // so "reganam" matched "Manager".
  assert.equal(filterTemplates(templates, "reganam").length, 0);
});

test("every filter chip finds a template tagged with it", () => {
  for (const f of FiltersData) {
    const tagged = { tags: [f.value] };
    assert.ok(matchesSearch(tagged, f.value), `filter ${f.label} never matches`);
  }
});

test("templates without tags or a title are handled", () => {
  assert.equal(matchesSearch({}, "x"), false);
  assert.equal(filterTemplates(null, "x").length, 0);
});
