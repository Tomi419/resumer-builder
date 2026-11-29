// Job-role tags used to label templates and to filter them on the home page.
export const initialTags = [
  "Software Engineer",
  "Front-end Developer",
  "Back-end Developer",
  "Full-stack Developer",
  "Web Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Data Scientist",
  "Product Manager",
  "Project Manager",
  "Business Analyst",
  "Marketing Manager",
  "Sales Representative",
  "Customer Service Representative",
  "HR Manager",
  "Financial Analyst",
  "Content Writer",
  "Teacher/Educator",
  "Healthcare Professional",
  "Legal Counsel",
];

// One filter chip per tag. The value is the tag itself so it matches what is
// stored on templates.
export const FiltersData = initialTags.map((tag, i) => ({
  id: String(i + 1),
  label: tag,
  value: tag,
}));
