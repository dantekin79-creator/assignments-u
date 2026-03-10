# Programming Joke Fetcher (Project Portfolio App)

A modern React application for managing and showcasing a portfolio of projects. Built with Vite, this app allows users to add, search, and display project entries in a clean, responsive interface.

## Features

- **Add Projects**: Interactive form to add new projects with details like title, client, category, description, technologies, completion date, and links.
- **Search Functionality**: Real-time search across project titles, clients, categories, descriptions, and technologies.
- **Responsive Design**: Optimized layout for desktop, tablet, and mobile devices using CSS Grid and media queries.
- **Live Editor**: Instant updates to the project list upon adding new entries.
- **Accessible**: Semantic HTML and ARIA labels for screen readers.

## Setup and Usage

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dantekin79-creator/assignments-u.git
   cd assignments-u
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

### Building for Production

To build the app for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable React components
│   ├── Header.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectForm.jsx
│   ├── ProjectList.jsx
│   └── SearchBar.jsx
├── hooks/          # Custom React hooks (reserved for future use)
├── styles/         # Shared style modules (reserved for future use)
├── tests/          # Test files (reserved for future use)
├── App.jsx         # Main application component
├── App.css         # Global styles
├── index.css       # Base styles
└── main.jsx        # Application entry point
```

## Known Limitations

- Data is stored in local state and will reset on page refresh. Future versions may include persistent storage (e.g., localStorage or a backend API).
- No backend integration; all data is client-side.
- Search is case-insensitive but does not support advanced queries like exact matches or filters.
- No user authentication or multi-user support.
- Technologies list is comma-separated text input; could be improved with tags or autocomplete.

## Technologies Used

- **React**: Component-based UI library
- **Vite**: Fast build tool and development server
- **CSS**: Custom styles with CSS variables for theming
- **JavaScript (ES6+)**: Modern JavaScript features

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Make your changes and commit: `git commit -m 'Add feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Open a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).
