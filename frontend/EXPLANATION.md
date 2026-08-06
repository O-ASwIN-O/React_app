# CineSphere 3D - Application Code & Workflow Explanation

This guide provides a detailed explanation of the application architecture, code files, data flow, and developer workflow for **CineSphere 3D**.

---

## 1. Architectural Workflow & Data Flow

Below is a conceptual map of how the application components, state contexts, and external APIs communicate:

```mermaid
graph TD
    User([User Browser]) <--> |Interacts| UI[React UI Components]
    UI <--> |Reads/Writes Favorites| Context[MovieContext.jsx]
    UI --> |Triggers Searches| API[api.js]
    API <--> |Fetch Requests| TMDB[TMDB External API]
    Context --> |Syncs LocalState| Storage[(Browser LocalStorage)]
```

### Data Flow Execution:
1. **Page Load**: When the app starts, `App.jsx` mounts the `MovieProvider` from `MovieContext.jsx`. The context reads any existing favorited movies stored in browser `localStorage`.
2. **Home Page**: `Home.jsx` calls `getPopularMovies()` from `api.js` on mount to fetch popular movies from the TMDB API.
3. **Searching**: When a user inputs a query, the app fires a search request to the TMDB API via `searchMovies(query)`.
4. **Favoriting**: Clicking the heart icon on a `MovieCard` calls `addToFavorites()` or `removeFromFavorites()` inside `MovieContext.jsx`. This updates the context React state, which triggers a re-render and automatically saves the updated list to `localStorage`.

---

## 2. File-by-File Code Explanation

### 📁 Core Setup & Routing

#### [App.jsx](file:///f:/Learning/FullStack/React/frontend/src/App.jsx)
- **Role**: The main entry point of the React layout.
- **Logic**:
  - Wraps the entire app in the `<MovieProvider>` context so all sub-components can access the global favorites state.
  - Implements React Router (`<Routes>`, `<Route>`) to toggle between the `Home` page (`/`) and `Favorites` page (`/Favorites`).
  - Displays the sticky `<NavBar>` at the top.

---

### 📁 Context & State Management

#### [MovieContext.jsx](file:///f:/Learning/FullStack/React/frontend/src/contexts/MovieContext.jsx)
- **Role**: Global state manager for user favorites.
- **Logic**:
  - Creates a React Context (`MovieContext`) and a hook (`useMovieContext`).
  - Stores a list of `favorites` in local state.
  - **`useEffect` on mount**: Reads favorite movies from the browser's `localStorage` to persist favorites across tab reloads.
  - **Functions exposed**:
    - `addToFavorites(movie)`: Appends a movie object to the state list and saves to `localStorage`.
    - `removeFromFavorites(movieId)`: Filters out the movie by ID and updates state and `localStorage`.
    - `isFavorite(movieId)`: Checks if a specific movie exists in the current favorites list.

---

### 📁 API Service Layer

#### [api.js](file:///f:/Learning/FullStack/React/frontend/src/services/api.js)
- **Role**: Communication layer with The Movie Database (TMDB).
- **Logic**:
  - Reads the TMDB API key dynamically from the Vite environment variable: `import.meta.env.VITE_TMDB_API_KEY`.
  - The API key is stored in a local `.env` file that is kept secret and ignored by Git.
  - **`getPopularMovies()`**: Fetches and returns popular movies from the TMDB endpoint `/movie/popular`.
  - **`searchMovies(query)`**: Encodes search strings and queries `/search/movie` to fetch matching titles.

---

### 📁 Page Components

#### [Home.jsx](file:///f:/Learning/FullStack/React/frontend/src/pages/Home.jsx)
- **Role**: Feeds and displays popular and searched movie grids.
- **Logic**:
  - Initializes local state for `movies`, `SearchQuery`, `error`, and `loading`.
  - **`useEffect`**: Automatically calls `loadPopularMovies` on component mount to retrieve TMDB's daily popular movies.
  - **`handleSearch()`**: Intercepts form submissions, queries TMDB via the API service, and sets the returned search results.
  - Renders a list of `<MovieCard>` components in a responsive grid.

#### [Favorites.jsx](file:///f:/Learning/FullStack/React/frontend/src/pages/Favorites.jsx)
- **Role**: Renders the user's favorites collection.
- **Logic**:
  - Grabs the global `favorites` list from `useMovieContext()`.
  - If the list contains movies, it maps and displays them as `<MovieCard>` components.
  - If the list is empty, it displays an elegant glassmorphic placeholder advising the user to add favorites.

---

### 📁 UI Components

#### [NavBar.jsx](file:///f:/Learning/FullStack/React/frontend/src/components/NavBar.jsx)
- **Role**: Sticky header containing links.
- **Logic**:
  - Uses React Router Link tags to change routes client-side without refreshing the page.

#### [MovieCard.jsx](file:///f:/Learning/FullStack/React/frontend/src/components/MovieCard.jsx)
- **Role**: Visual movie card display.
- **Logic**:
  - Takes a `movie` object as a prop.
  - Resolves TMDB poster image paths (`https://image.tmdb.org/t/p/w500${movie.poster_path}`).
  - Uses `isFavorite` from context to determine the visual active status of the heart button.
  - Triggers context add/remove functions on button clicks.

---

## 3. Developer Workflow

### 1. Local Development Loop
To run and modify this codebase locally, follow these steps:
- **Dependency Installation**: Run `npm install` to download dependencies from `package.json` (such as `react`, `react-dom`, and `react-router-dom`).
- **Local Dev Server**: Run `npm run dev` to start Vite. This opens an HTTP server with Hot Module Replacement (HMR). Any CSS or JS edits will immediately update in the browser without reloading state.

### 2. Building for Production
Before deploying to production, run the build compiler:
```bash
npm run build
```
- **Process**: Vite bundles, minifies, and compiles all JSX and CSS files into a high-performance, compact production bundle in the `dist` folder.
- **Compilation Check**: This command is useful for catching React syntax errors, missing imports, and broken files before pushing code to main branches.
