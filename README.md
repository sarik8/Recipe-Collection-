# Recipe Collection

A responsive single-page application for browsing and managing a recipe collection, built with React, TypeScript and Vite for 5COSC026W Advanced Client-Side Development.

**Live site:** https://sarik8.github.io/Recipe-Collection-/
**Repository:** https://github.com/sarik8/Recipe-Collection-

**Demo login:** username `chef`, password `recipe123` (simulated, for coursework only)

## Features

- **Browse recipes:** home page with favourites, a full list, and a detail page for each recipe
- **Search, filter and sort:** search by title or ingredient, filter by category and difficulty, sort by title or preparation time
- **Full CRUD:** create, view, edit (pre-filled form) and delete (with a confirmation dialog) recipes
- **Forms and validation:** controlled inputs, field-level error messages, five validation rules on the recipe form, and a submit button that stays disabled until the form is valid
- **Simulated authentication:** login with validation, a fake token with a 30-minute expiry, protected routes, and logout that clears the session
- **Routing:** React Router with a shared layout, a dynamic route (`/recipes/:id`), protected routes, and a not-found page, using `HashRouter` for GitHub Pages
- **State management:** Zustand for global state (auth session and recipe collection), `useState` for local UI state
- **Loading, error and empty states** on every data view, with a retry button on errors
- **Optimistic UI** when toggling a favourite, with rollback on failure
- **Responsive and accessible:** mobile-first layout tested at 375px and 1280px, semantic HTML, labelled inputs, ARIA attributes, a skip link, visible focus styles and keyboard navigation
- **Tests:** 41 unit and component tests with Vitest and React Testing Library

## Tech stack

React 19, TypeScript, Vite, React Router, Zustand, Vitest, React Testing Library, ESLint, gh-pages

## Setup and installation

Requires Node.js 18 or later.

```bash
git clone https://github.com/sarik8/Recipe-Collection-.git
cd Recipe-Collection-
npm install
```

## Running the application

```bash
npm run dev        # development server at http://localhost:5173
npm test           # run all tests once
npm run lint       # check code style
npm run build      # production build into dist/
npm run preview    # preview the production build at http://localhost:4173/Recipe-Collection-/
npm run deploy     # build and publish to GitHub Pages (gh-pages branch)
```

## Running the tests

Tests use Vitest with React Testing Library and jsdom. Configuration is in `vite.config.ts` and `src/test/setup.ts`. Test files sit next to the code they test (`*.test.ts` and `*.test.tsx`).

```bash
npm test
```

Covered: form validation rules, search/filter/sort logic, the service layer (with `fetch` mocked), the auth store, protected routes, the login form, and the `RecipeCard` and `ErrorMessage` components.

## Project structure

```
public/data/recipes.json   Recipe data (served as a static asset)
src/
  components/              Reusable UI components (Layout, RecipeCard, RecipeForm, FormField, ...)
  pages/                   Route-level pages
  services/                Data access (recipe service, simulated auth service)
  store/                   Zustand stores (auth, recipes)
  hooks/                   Custom hooks (useRecipes, useRecipe, usePageTitle)
  utils/                   Pure logic (validation, filtering)
  types/                   TypeScript types
  test/                    Test setup and shared test data
```

## JSON data structure

Recipes are stored in `public/data/recipes.json` as an array of 12 objects and loaded with `fetch()` through the service layer.

| Field | Type | Description |
|---|---|---|
| `id` | number | Unique identifier |
| `title` | string | Recipe name |
| `category` | string | `Breakfast`, `Lunch`, `Dinner`, `Dessert` or `Snack` |
| `difficulty` | string | `Easy`, `Medium` or `Hard` |
| `prepTimeMinutes` | number | Preparation time in minutes |
| `servings` | number | Number of servings |
| `ingredients` | string[] | List of ingredients |
| `instructions` | string | Method |
| `isFavourite` | boolean | Whether the recipe is a favourite |

Example:

```json
{
  "id": 1,
  "title": "Pancakes",
  "category": "Breakfast",
  "difficulty": "Easy",
  "prepTimeMinutes": 20,
  "servings": 4,
  "ingredients": ["Flour", "Milk", "Eggs", "Sugar", "Butter"],
  "instructions": "Whisk the dry ingredients, add milk and eggs, then fry...",
  "isFavourite": true
}
```

## Data persistence

GitHub Pages is static hosting, so there is no database. Create, update and delete operations change data held in memory through a service layer that simulates network delay. **Changes are lost when the page is refreshed.** The footer of the application says this.

## Authentication and security notes

Login is simulated. The credentials are demo values in the client code, and the "token" is a random string. This is not real security: anyone can read the code, and protected routes only control what the interface shows. Real protection needs a server that verifies a token on every request.

The token is stored in `sessionStorage`, which is cleared when the tab closes. The main risk is cross-site scripting (XSS): any script running on the page can read browser storage. The risk is reduced by React escaping rendered values, by not using `dangerouslySetInnerHTML`, and by not loading third-party scripts. An `httpOnly` cookie set by a server would be safer, but needs a backend. The session also expires after 30 minutes.

## Screenshots

| Home (desktop) | Recipes (desktop) |
|---|---|
| ![Home page at 1280px](docs/screenshots/home-desktop.png) | ![Recipe list with filters at 1280px](docs/screenshots/recipes-desktop.png) |

| Recipe detail | Login |
|---|---|
| ![Recipe detail page](docs/screenshots/recipe-detail.png) | ![Login form](docs/screenshots/login.png) |

| Form validation | Mobile (375px) |
|---|---|
| ![Recipe form showing validation errors](docs/screenshots/form-validation.png) | ![Home page at 375px](docs/screenshots/home-mobile.png) |

![Passing test output](docs/screenshots/tests-passing.png)

## Reflection

I developed a Recipe Collection app, a responsive single page application where users can browse, search and manage their recipes. I felt that this was a good idea as recipes have well defined fields that could be used for validation and filtering and therefore suited the CRUD, forms and state management aspects of the assignment. The app was written in React/TypeScript using Vite. Zustand was used to handle the global state and React Router for the routing and a JSON file in the public/ directory held the recipe information.

One of the biggest challenges I had was getting the app to deploy. When I built the app for production I got a blank page as the js file was returning a 404 error. It turned out that the Vite base path for github pages did not work with vite preview. I fixed this by making the base path conditional so that dev and test still worked ok. I also used HashRouter as github pages do not like redirecting to index.html for deep links. Other things I struggled with were running the npm commands in the wrong folder and ESLint telling me a react hook was used outside of a component. Lastly I had to decide on how I wanted to show the validation errors, I decided to only show them once the user had left the field and not whilst typing.

I learnt more about how to separate the Service layer, Store and User Interface during this project which meant that each page only had to show the state rather than do everything. I gained some experience in testing using mocks and fake timers. Also I learnt about the importance of accessibility and put in labels, skip links, focus and keyboard nav checks.

With more time I would add LocalStorage to save the changes, put the filters in the url and do some pagination. Also look at using TanStack Query for dealing with the server state.

I used Claude (Anthropic) to help me with planning the development, understanding what was wrong and getting some ideas on the code, tests and css. I then ran the application myself and did the testing and any changes to the generated code. I do understand the code that I have put forward and can explain it.

I put the simulated token into sessionStorage (which gets cleared when the browser tab is closed) for auth. One of the big security issues here is XSS - anything that runs in the browser can read from sessionStorage. I mitigated this somewhat by not using dangerouslySetInnerHTML and having a 30 min timeout on the token. In a real app I would use an httpOnly cookie (managed by the server) since this can’t be accessed by JS.

## AI tools declaration

- **Tool used:** Claude (Anthropic)
- **Purpose:** Used throughout the project as a step-by-step guide and coding assistant: to plan the project structure and build order; to draft the React components, TypeScript types, service layer, Zustand stores, validation and filtering logic, CSS layouts and Vitest tests; to explain and fix errors (for example the GitHub Pages base path, ESLint hook errors and Git/terminal mistakes); and to suggest accessibility improvements.
- **Approximate influence on submitted code:** Roughly 30% of the code was drafted or suggested by Claude. I typed or pasted it into the project, ran it, tested it in the browser, debugged errors, fixed mistakes such as a duplicated function and misplaced hook calls, and made my own changes. I reviewed the submitted code and can explain how it works.
- I tested the application, ran the tests, and can explain the submitted code.