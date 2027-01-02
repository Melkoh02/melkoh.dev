# melkoh.dev

Melkoh's portfolio, and the home of their tools, built with React 19, TypeScript, Tailwind CSS 4, and Vite.

## Features

- **Project shelf**: every tool and project is a small animated object on a shelf
- **Project details**: choosing an object opens its description, tech stack, screenshots and links right below it
- **Made for phones too**: three objects per shelf, and details in a sheet with screenshots to swipe through
- **English and Spanish**: follows the browser's language, with a switch in the header
- **Reduced motion**: nothing moves for people who ask their device for less motion

## Tech Stack

| Layer     | Tech                              |
| --------- | --------------------------------- |
| Framework | React 19, TypeScript 5.8          |
| Build     | Vite 7                            |
| Styling   | Tailwind CSS 4 (CSS-based config) |
| Routing   | React Router DOM 7                |
| i18n      | i18next, react-i18next            |
| Linting   | ESLint 9 (flat config), Prettier  |
| Fonts     | Fredoka (Google Fonts)            |

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn

### Development

```bash
# Install dependencies
yarn install

# Start dev server
yarn dev
```

Opens at `http://localhost:5173`.

### Build

```bash
yarn build
```

Output goes to `dist/`.

### Other Scripts

```bash
yarn preview       # Preview production build locally
yarn type-check    # Run TypeScript type checking
yarn lint          # Lint with ESLint
yarn lint:fix      # Lint and auto-fix
yarn format        # Format with Prettier
yarn format:check  # Check formatting without writing
```

## App Menu

`app-menu/` holds the menu that links all the apps, shown behind the logo in each of them. After a change, or to add an app, copy it into the projects in the folders next to this one and release each of them:

```bash
node app-menu/share.js          # Copy it into every app
node app-menu/share.js --check  # Only list the apps with an old copy
```

## Project Structure

```
src/
├── assets/                 # Screenshots
├── components/
│   ├── atoms/
│   │   ├── objects/           # Drawn objects, one file each
│   │   ├── CloseButton.tsx
│   │   ├── icons.tsx
│   │   └── SectionTitle.tsx
│   ├── molecules/
│   │   ├── ProjectGallery.tsx # Screenshots in a project panel
│   │   ├── ProjectPanel.tsx   # Details of one project, under the shelf
│   │   ├── ProjectSheet.tsx   # The same details on a phone
│   │   ├── ProjectDetails.tsx # Text and stack, shared by both
│   │   ├── ProjectLinks.tsx   # Open and code buttons, shared by both
│   │   ├── ScreenshotStrip.tsx # Screenshots to swipe through
│   │   └── ShelfButton.tsx    # Object, shelf and name
│   └── organisms/          # Page sections; ProjectShelves opens the panels
├── data/
│   └── projects.ts         # Projects, their stacks, links and screenshots
├── lib/                    # Picture preloading, reduced motion, useMediaQuery
├── localization/           # i18next setup and en/es texts
├── pages/                  # Router and home page
├── index.css               # Tailwind theme and object animations
└── main.tsx
```

## Adding a Project

1. Draw its object in `src/components/atoms/objects/`, on the 200 by 220 frame of `ShelfObject`
2. Add it to `ALL_TOOLS` or `ALL_WORK` in `src/data/projects.ts`. Without a `url` it shows as on the way; add `code` only for public repositories, and `isHidden` to keep a project without showing it
3. Add its text under `projects.<id>` in both locale files, with one caption per screenshot, or a single one for `phones` galleries. Every picture needs its size, which holds its place while it loads

## Adding a New Language

1. Create `src/localization/locales/{lang}.json` copying the structure from `en.json`
2. Add the import and resource entry in `src/localization/index.ts`

The language detector checks `localStorage` first, then falls back to the browser's preferred language.

## License

MIT
