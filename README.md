# Simple Library App

A clean, responsive, and secure digital bookshelf web application built using vanilla HTML, CSS, and JavaScript. This project serves as a practical implementation of fundamental front-end web development core concepts.

---

## Features

- **Dynamic Book Tracking:** Add new books to your digital shelf with structural information (Title, Author, Page Count, and Reading Status).
- **Robust 2-Column CSS Grid Layout:** Features an elegant cream-beige dashboard that dynamically displays two book cards per row for layout efficiency.
- **Dynamic Counter:** Tracks total book entries inside the collection in real-time.
- **State Toggling:** Interactively switch a book's reading status between "Read" and "Not read yet" directly from the dashboard card.
- **Secure Deletions:** Safely targets and filters out cards using unique cryptographically generated IDs (crypto.randomUUID()).
- **XSS Defended:** Protected against Cross-Site Scripting (XSS) injection attacks by creating independent DOM elements and injecting user content safely via textContent.

---

## Built With

- **HTML5:** Semantic architecture including the native <dialog> element modal overlay.
- **CSS3:** Advanced layouts via CSS Grid, absolute positioning layout wrappers, custom theme properties (:root), and fluid responsive adjustments.
- **JavaScript (ES6+):** Object Constructing, event bubbling management, array processing (.forEach(), .find(), .filter()), and manual DOM generation nodes.

---
