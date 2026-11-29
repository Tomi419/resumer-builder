// True when the search term is empty or appears (case-insensitively) in any of
// the template's tags or its title.
export const matchesSearch = (template, term) => {
  const needle = (term || "").trim().toLowerCase();
  if (!needle) return true;
  const haystack = [...(template?.tags || []), template?.title || ""];
  return haystack.some((text) => String(text).toLowerCase().includes(needle));
};

export const filterTemplates = (templates, term) =>
  (templates || []).filter((template) => matchesSearch(template, term));
