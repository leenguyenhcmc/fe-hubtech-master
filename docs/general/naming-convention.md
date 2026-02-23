# Naming Convention
**Folder name**: should be camelCase. Example: components

**Filename**:
- React UI component’s filenames should be PascalCase.
Example: LoginScreen.tsx
- All non-component files files should be camelCase
Example: commonUtils.ts

**Component name**:
Use the filename as the component name. For example, ReservationCard.jsx should have a reference name of ReservationCard. However, for root components of a directory, use index.tsx as the filename and use the directory name as the component name:
```sh
// bad
import Footer from './Footer/Footer';

// bad
import Footer from './Footer/index';

// good
import Footer from './Footer';
```

**Constant**: should be written in capital letters  (UPPERCASE). If a variable has more than one word in its variable declaration name, it makes use of an underscore (_). Example: DAYS_UNTIL_TOMORROW

**Boolean**: use 'is; or 'has'. Example: isVisible, hasEncryption

**Function**: function name should be camelCase. It's a best practice to actually tell what the function is doing by giving the function name a verb as prefix (e.g. get, fetch, push, apply, calculate, compute, post)

**CSS**: use the structured naming convention called BEM.
Example: .stick-man__head, .stick-man--red, .stick-man__head--red

## Sample project structure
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
        index.tsx
        style.tsx
      /CartProduct
        index.tsx
      index.ts
    index.ts

  /containers
    /Farm
      /LandingPage
        BasicInformation.tsx
        index.tsx
      /Process
        /CreatePage
          index.tsx
      index.ts

  /core
    /Button
      index.tsx
      styles.tsx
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

  /styles

  /utils

  env.ts
  rootReducer.ts
  store.ts
```

**References:**

[Airbnb React/JSX Style Guide]

[JavaScript Naming Conventions]

[CSS Naming Conventions that Will Save You Hours of Debugging]

[Airbnb React/JSX Style Guide]: <https://github.com/airbnb/javascript/tree/master/react#naming>
[CSS Naming Conventions that Will Save You Hours of Debugging]: <https://www.freecodecamp.org/news/css-naming-conventions-that-will-save-you-hours-of-debugging-35cea737d849/>
[JavaScript Naming Conventions]: <https://www.robinwieruch.de/javascript-naming-conventions>

