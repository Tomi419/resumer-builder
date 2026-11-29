# Resume Builder

[![tests](https://github.com/Tomi419/resumer-builder/actions/workflows/tests.yml/badge.svg)](https://github.com/Tomi419/resumer-builder/actions/workflows/tests.yml)

A React web app for building a CV from ready-made templates and exporting it. Firebase provides sign-in, storage and the database.

## Features

- **Sign-in:** Google or GitHub through Firebase Authentication.
- **Template gallery:** filter by job role (Software Engineer, Data Scientist, HR Manager…) or search by tag or title.
- **Saving templates:** add templates to your collections or favourites, stored per user in Firestore.
- **Resume editor:** fill in a template, save it to your profile and export it as PDF or image (`jspdf`, `html-to-image`).
- **Admin page:** admin users can upload new template designs to Firebase Storage and tag them.

## Tech

React 18, React Router 6, React Query, Tailwind CSS, Framer Motion and Firebase (Auth, Firestore, Storage), bootstrapped with Create React App.

## Getting started

1. Create a Firebase project with Authentication (Google and GitHub providers), Firestore and Storage enabled.
2. Copy `.env.example` to `.env` and fill in your web app config. `.env` is git-ignored.
3. Install and run:

   ```bash
   yarn install
   yarn start
   ```

## Tests

The search and filter logic is kept in plain modules (`src/utils/search.js`, `src/utils/tags.js`), so it can be tested without a browser or a Firebase connection. The tests use Node's built-in test runner, need no install, and run in GitHub Actions on every push and pull request:

```bash
node --test tests/*.test.mjs   # or: yarn test:unit
```

## Project layout

```
src/
  api/          Firestore queries used by the hooks
  components/   filters, template cards, auth buttons
  config/       Firebase initialisation (reads .env)
  containers/   app shell, header, footer
  designs/      the resume templates
  hooks/        React Query hooks (user, templates, filters)
  pages/        home, auth, profile, create template, create resume
  utils/        tags, search and Firestore helpers
tests/          unit tests (node:test)
```
