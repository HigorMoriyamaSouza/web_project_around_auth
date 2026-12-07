# Around the U.S. — React Authentication & Authorization
# Tripleten web_project_around_auth

A responsive, single-page photo-sharing interface built with **React** and **Vite** as part of **TripleTen Sprint 17**. This iteration adds account registration, sign-in, persistent token-based sessions, and protected routes to the existing profile and photo-card experience.

## Features

### Authentication and navigation

- **Sign up** with an email address and password.
- **Sign in** to receive an authentication token.
- **Stay signed in across refreshes** by retrieving a stored token and verifying it when the app loads.
- **Protect the main page** with a React Router guard; unauthenticated visitors are redirected to `/signin`.
- **Sign out** by clearing the stored token and returning to the sign-in page.
- Display the signed-in email address in the header.
- Show success or failure feedback for registration and authentication requests.

### Profile and photo cards

- Display and edit the user profile name, description, and avatar.
- Load and display photo cards from the Around the U.S. API.
- Add new cards with a title and image URL.
- Open images in a larger preview popup.
- Like, unlike, and delete cards.
- Share user profile data across components using React Context.

## Tech stack

- **React 19** — components, state, effects, and Context API
- **React Router DOM 6** — client-side routing and protected routes
- **Vite 6** — development server and production build
- **JavaScript (JSX)** — application logic
- **CSS** — responsive layouts and UI components
- **Fetch API** — requests to external services
- **ESLint** — code quality checks

## Getting started

### Requirements

- Node.js and npm, using versions compatible with the project's dependencies
- Internet access to the TripleTen APIs used by the application

### Installation

```bash
git clone <your-repository-url>
cd web_project_around_auth
npm install
```

If you've already downloaded or cloned the project, open a terminal in its root directory and run `npm install`.

### Run locally

```bash
npm run dev
```

The Vite configuration sets the development server to **http://localhost:3000**. Open the address shown in the terminal.

### Build for production

```bash
npm run build
```

The generated static assets are written to `dist/`.

To preview the build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Available npm scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start Vite's development server and open the app |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## Application routes

| Route | Access | Description |
| --- | --- | --- |
| `/signup` | Public | User registration form |
| `/signin` | Public | User sign-in form |
| `/` | Protected | Profile and photo cards |
| Other paths | Redirect | Redirect toward `/`, which is guarded for signed-out users |

The `ProtectedRoute` component checks the application's `isLoggedIn` state and redirects unauthenticated users to `/signin`.

## Authentication flow

1. **Registration:** The sign-up form sends email and password to the TripleTen authentication API. A successful response opens a success popup and navigates to `/signin`.
2. **Login:** The sign-in form submits credentials. When the server returns a token, the application stores it under the `jwt` key in `localStorage`, updates login state, and navigates to `/`.
3. **Session restoration:** On app initialization, a saved token is sent to the authentication service's `/users/me` endpoint. On a successful response, the app restores the user's email and logged-in state.
4. **Logout:** The app removes the token, updates login state, and navigates to `/signin`.

Client-side route protection controls what the interface displays; actual access control must be enforced by the relevant backend APIs.

## External API integrations

This repository contains the **frontend**, not a local authentication or MongoDB server. It uses two preconfigured TripleTen services:

| Service | Base URL | Used for |
| --- | --- | --- |
| Authentication | `https://se-register-api.en.tripleten-services.com/v1` | `POST /signup`, `POST /signin`, `GET /users/me` for token verification |
| Around the U.S. | `https://around-api.pt-br.tripleten-services.com/v1` | Profile and card operations |

The Around the U.S. API integration includes the following operations:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/users/me` | Get profile information |
| `PATCH` | `/users/me` | Update profile name and description |
| `PATCH` | `/users/me/avatar` | Update profile avatar |
| `GET` | `/cards` | Retrieve cards |
| `POST` | `/cards` | Create a card |
| `DELETE` | `/cards/:id` | Delete a card |
| `PUT` | `/cards/:id/likes` | Like a card |
| `DELETE` | `/cards/:id/likes` | Remove a like |

Authentication requests are implemented in `src/utils/auth.js`, token storage in `src/utils/token.js`, and profile/card requests in `src/utils/Api.js`.

## Project structure

```text
web_project_around_auth/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── blocks/                     # Component CSS files
│   ├── components/
│   │   ├── App.jsx                 # App state, routing, and API actions
│   │   ├── AuthenticationAuthorization/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── Header/
│   │   ├── Main/                    # Profile, cards, and popups
│   │   ├── ProtectedRoute/
│   │   └── Footer/
│   ├── contexts/
│   │   └── CurrentUserContext.js
│   ├── images/
│   ├── utils/
│   │   ├── Api.js                  # Profile and card API client
│   │   ├── auth.js                 # Registration and sign-in requests
│   │   └── token.js                # JWT localStorage helpers
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Implementation notes and limitations

- The application depends on **external TripleTen APIs** being available; credentials and API responses are handled by those services.
- The authentication token is stored in browser `localStorage`. This is a coursework implementation; a production application should evaluate token storage, XSS protections, session expiration, and server-enforced authorization carefully.
- API endpoints and the Around the U.S. API authorization header are configured directly in the frontend source; these are not environment-variable settings in this version.
- The UI displays request feedback for authentication, but it does not yet provide comprehensive form validation or automated tests.
- This project is a **frontend** implementation and does not include the Express/MongoDB backend developed in an earlier sprint.

## Learning objectives

This sprint focuses on implementing sign-up and sign-in flows, working with authentication tokens, restoring sessions, protecting routes, managing asynchronous requests, and connecting authentication state to an existing React interface.
