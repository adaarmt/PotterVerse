<img width="1917" height="972" alt="potterverse" src="https://github.com/user-attachments/assets/1f3ffaea-9792-4062-aade-a928963970c8" />
# PotterVerse — Harry Potter Film Catalog

[Live Demo](https://adaarmt.github.io/PotterVerse/)

A responsive web catalog showcasing all eight films in the *Harry Potter* series, built as one of my first frontend web development projects.

## Features

- **Main Film Catalog (`index.html`):** Displays all eight films with poster cards and smooth navigation.
- **Dynamic Detail Page (`page2.html`):** Loads each movie's title, iconic quote, IMDb rating, release date, duration, director, synopsis, and trailer link dynamically using URL parameters.
- **Movie-Specific Themes:** Automatically switches the page color palette and hero banner image depending on the selected movie.

## Technologies & Concepts Used

- **HTML5:** Semantic structure for the catalog grid, hero banner, and detail cards.
- **CSS3:**
  - **Flexbox** for responsive card layouts and alignment.
  - **CSS Variables (`:root`)** for switching between 8 different film-specific color themes dynamically.
  - **Positioning (`fixed` / `sticky`)** and custom background styling for full-width hero banners.
- **JavaScript (Vanilla JS):**
  - **Arrays & Objects (`data.js`)** to store and organize movie data.
  - **`URLSearchParams` & `.find()`** to read the selected movie ID from the URL and fetch the matching film.
  - **DOM Manipulation** to populate page content and apply dynamic theme classes.

## Project Structure

```text
├── index.html      # Main film catalog page
├── style.css       # Styling for the main page
├── page2.html      # Dynamic movie detail page
├── page2.css       # Theme variables and detail page layout
├── data.js         # Array of objects containing all 8 movies' data
├── page2.js        # Dynamic content rendering and theme logic
└── img/            # Movie posters and hero banner images
