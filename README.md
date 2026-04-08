# 📅 Photorealistic Wall Calendar

A high-fidelity, interactive React application that mimics the aesthetic and physical properties of a premium wall-hanging calendar. Featuring photorealistic 3D elements, smooth animations, and persistent event management.

![Calendar Preview](src/assets/hero.png)

## ✨ Features

- **Photorealistic 3D Design**: Hand-crafted CSS and SVG-based textures for a premium "real-world" look.
- **Hanging Mechanism**: Detailed 3D-styled nail and wire-loop assembly with realistic shadows.
- **Spiral Binding**: Metallic wire-o spiral binding with depth, gradients, and cast shadows.
- **Event Management**: Add, view, and delete events with persistent storage via `localStorage`.
- **Dynamic Interaction**: Hover effects on dates and smooth month-to-month navigation.
- **Notes Section**: Integrated notepad component for quick reminders.
- **Responsive Layout**: Designed to feel like a physical object hanging on your wall, scaling dynamically to fit the viewport.

## 🚀 Getting Started

Follow these steps to get the project running locally on your machine.

### Prerequisites

- **Node.js**: Ensure you have Node.js installed (v18 or higher recommended).
- **npm**: Standard Node Package Manager.

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone https://github.com/snm595/Calendar.git
   cd Calendar
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the Application

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port specified in your terminal).

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be generated in the `dist` directory.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: Vanilla CSS & [Tailwind CSS 4](https://tailwindcss.com/)
- **Date Utility**: [date-fns](https://date-fns.org/)
- **Icons/SVG**: Custom SVG for the spiral and hanging assembly.

## 📂 Project Structure

- `src/components/Calendar.jsx`: Core calendar logic and grid.
- `src/components/DateCell.jsx`: Individual date rendering with event indicators.
- `src/components/SpiralBinding.jsx`: The photorealistic 3D spiral component.
- `src/components/EventModal.jsx`: Modal for managing calendar events.
- `src/components/Notes.jsx`: Interactive notes sidebar.
- `src/index.css`: Global styles and design system tokens.

---

*Created with ❤️ for a more beautiful web.*
