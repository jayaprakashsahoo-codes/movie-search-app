# 🎬 Movie Search App

A React app for searching movies via the OMDb API and saving favorites locally in the browser. Built with React, React Router, and Tailwind CSS.

## Features

- 🔍 Search for movies by title using the OMDb API
- ⏳ Loading state while a search is in progress
- 🚫 "No results found" message when a search returns nothing
- 🖼️ Responsive movie card grid with poster fallback for broken images
- ❤️ Add movies to a "Favorites" list, persisted with `localStorage`
- 🗑️ Remove movies from favorites
- 🚦 Duplicate-safe favorites (prevents adding the same movie twice)
- 🧭 Client-side routing between Home and Favorites pages

## Tech Stack

- **React** (functional components + hooks)
- **React Router DOM** (`BrowserRouter`, `Routes`, `Route`)
- **Tailwind CSS** for styling
- **OMDb API** for movie data
- **Vite** as the build tool
- **localStorage** for persisting favorites across sessions

## Project Structure

```
08-PROJECT/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   ├── Content.jsx       # Displays search results, handles "Add to favorite"
│   │   ├── Favorites.jsx     # Displays and manages saved favorite movies
│   │   ├── Navbar.jsx        # Top navigation (Home / Favorites links)
│   │   └── Searchbar.jsx     # Search form, fetches movies from OMDb API
│   ├── App.jsx                # Route definitions
│   ├── index.css               # Tailwind entry point / global styles
│   └── main.jsx                 # App entry point, wraps App in BrowserRouter
├── .env                          # Local environment variables (OMDb API key)
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v16 or later recommended)
- An OMDb API key — get a free one at [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)

### Installation

1. Clone the repository
   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your OMDb API key
   ```
   VITE_API_KEY=your_omdb_api_key_here
   ```

4. Start the development server
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

## How It Works

- **Searching:** `Searchbar` sends a request to the OMDb API using the search term and displays results by lifting state up to `App`, which passes the movie list and a `loading` flag down to `Content`.
- **Loading & empty states:** `loading` is set to `true` right before the fetch and `false` once it resolves (success or failure). `Content` shows a loading message while a search is in flight, and a "No results found" message when the search completes with zero matches.
- **Favorites:** Clicking "Add to favorite" on a movie card checks `localStorage` for duplicates (by `imdbID`) before saving. The `Favorites` page reads directly from `localStorage` on load and lets you remove entries, updating both React state and `localStorage` in sync.
- **Broken posters:** If a poster image fails to load (or OMDb returns `"N/A"`), an `onError` handler swaps in a placeholder image so the layout never breaks.

## Possible Future Improvements

- Debounced search input instead of (or alongside) submit-on-click
- Toast/error UI instead of `console.log` for failed API calls
- Fetch an initial set of results on first page load
- Only show "No results found" after an actual search (not before the user has searched at all)
- Migrate favorites from `localStorage` to a backend + database for persistence across devices

## License

This project is open source and available under the [MIT License](LICENSE).