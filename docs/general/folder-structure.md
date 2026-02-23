# Folder structure & some basic rules to write clean code
### Folder structrure ###
**Directory Layout**
- All files related to any one component (such as JavaScript, CSS, assets, tests) should be in a single folder. Having everything centralized in one folder makes it very easy to move the folder and all its assets around or delete it.
- Core UI components such as Button, Form, List e.t.c (your UI library essentially) should be kept in a separate directory. This is a nice separation and makes it easy to act on this directory in isolation e.g. some developers can focus on this directory only. Furthermore, we could package it for use in another project.
- Keep different domains of business logic in different directories. For example if we have a redux store this should be kept in a different directory than our components directory. If we have services such as a service to do our http requests, a service to do currency conversion e.t.c these should be kept in a different directory probably named services

**Importing components**

Create an index.ts and immediately export the default
```sh
export { default } from './FilterSlider';
```
then import like this
```sh
import FilterSlider from 'components/FilterSlider'
```

**Sample project structure**
```sh
/src

  /api
    /services
      entity.ts
    auth.ts

  /assets
    /images
      /app
        logo.png

  /components
    /Product
      /Product
        /assets
        PreviewProductModal.tsx
        index.tsx
        style.tsx
      /CartProduct
        /utils
        index.tsx
      index.ts
    index.ts

  /containers
    /Farm
      /LandingPage
        /assets
        /utils
        BasicInformation.tsx
        index.tsx
      /Process
        /CreatePage
          /assets
          /utils
          index.tsx
      index.ts

  /core
    /Button
      /Button
        index.tsx
        styles.tsx
      /AddButton
        index.tsx
      index.ts
    /Tabs
      index.tsx
    index.ts

  /hoc
    /RequireAuth
      index.tsx
    index.ts

  /hooks
    useFetch.ts
    index.ts

  /redux
    rootReducer.ts
    store.ts

  /styles

  /utils

  env.ts


```

### Some basic rules to write clean code ###
- Use the DRY principle (Don't repeat yourself).
- Create multiple files instead of writing a big file (Componentization of code: fix to small functionality for each file).
- Avoid Inline CSS as and when possible (a CSS class should be created when there are more than 2 CSS attributes).
- Use a linter to make your code easier to review. Follow strict linting rules.
- Split your code into multiple smaller functions. Each with a single responsibility.
- Clean code is self-commenting(using the right variable names and function names). Use comments only to explain complex functions.
- Always write test cases for your code. Keep tests files in sync with the files they are testing.
- Destructuring your props is a good way to help make your coder cleaner and more maintainable.
For example (async function authenticate({ user_id, token }) {})
- Use useReducer when useState becomes complex.
- Putting imports in an order
a. React import
b. Library imports (Alphabetical order)
c. Absolute imports from the project (Alphabetical order)
d. Relative imports (Alphabetical order)
e. Import * as
f. Import ‘./<some file>.<some extension>
Each kind should be separated by an empty line. This makes your imports clean and easy to understand for all the components, 3rd-party libraries, and etc.
- Use index.js for each folder to export (Avoid repeating names on the imports)

**References:**

[React best practices-React at scale (Part 2)]

[React coding Standards and Practices]

[React Folder Structure in 5 Steps (2021)]

[React best practices-React at scale (Part 2)]: <https://onoufriosm.medium.com/react-best-practices-react-at-scale-part-2-11b69b96f5e>
[React coding Standards and Practices]: <https://medium.com/@navitasinghal77/react-coding-standards-and-practices-3b133bcaea8>
[React Folder Structure in 5 Steps (2021)]: <https://www.robinwieruch.de/react-folder-structure>

