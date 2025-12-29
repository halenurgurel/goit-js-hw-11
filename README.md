# JavaScript Homework: Pixabay Image Search Engine

This project is a dynamic web application developed using the **Pixabay API**. It allows users to search for high-quality images using keywords and features a modern, responsive interface with real-time feedback.

## 🚀 Overview

The application demonstrates proficiency in:

- **Asynchronous Programming:** Handling HTTP requests using the `Fetch API` and `Promises`.
- **API Integration:** Managing query parameters and processing JSON data from a third-party REST API.
- **UI/UX Enhancements:** Implementing loading states, modal galleries, and customized notification systems.

## 🛠 Tech Stack

- **Bundler:** Vite
- **Libraries:** - `iziToast` (Customized popup notifications for errors and warnings)
  - `SimpleLightbox` (Responsive touch-friendly image zooming and navigation)
- **Styling:** Custom CSS focusing on the "Montserrat" font family and a clean, modern grid layout.
- **API:** Pixabay API

## 📂 Project Structure

```text
├── index.html           # Main entry point and search form
├── src/
│   ├── main.js          # Core logic: API fetching, DOM manipulation, and library init
│   ├── style.css        # Custom styles for the gallery, loader, and iziToast overrides
│   └── img/             # Static assets including warning icons
├── package.json         # Project dependencies and scripts
└── vite.config.js       # Vite configuration
```

## 🕒 Features & Technical Highlights

### 🔍 Search Logic & Validation

The application processes user input to fetch specific image types (photos) in a horizontal orientation with safe search enabled.

- **Validation:** If the input field is empty, a custom `iziToast` error is triggered.

- **Loading State:** A CSS-animated loader appears during the fetch process and is hidden once the promise is settled using the `.finally()` block.

- **Error Handling:** Specific alerts are displayed if no images match the query or if a network error occurs.

### 🖼 Interactive Gallery

Results are rendered as a collection of informative cards showing:

- **Metrics:** Likes, Views, Comments, and Downloads for each image.

- **Lightbox Integration:** Clicking an image opens a full-screen preview. The gallery is updated via `lightbox.refresh()` after every new search to ensure smooth navigation.

### 🎨 Aesthetic Customization

- **iziToast:** Heavily customized in `style.css` to match specific design requirements, including border-bottom accents, white close buttons, and "Montserrat" typography.

- **Grid Layout:** A fluid `grid-template-columns` setup ensures the gallery looks great on all screen sizes.

## ⚙️ Installation & Development

To run this project locally, follow these steps:

1. **Clone the repository:**

```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
```

2. **Install Dependencies:**

```bash
npm install
```

3. **Start the development server:**

```bash
npm run dev
```

4. **Build for production:**

```bash
npm run build
```

## Author

**Halenur Gürel** _Homework Project - Asynchronous JavaScript & API Integration_ 🚀

**[Live Demo](https://halenurgurel.github.io/goit-js-hw-11/)** 📍

**Tech Stack:** HTML5 · CSS3 · JavaScript (ES6+) · Vite · Pixabay API · iziToast · SimpleLightbox

🔗 [GitHub Profile](https://github.com/halenurgurel)

🎯 _“This project demonstrates how to handle asynchronous data streams, manage UI states during network requests, and provide a polished user experience through integrated third-party libraries.”_
