# Project Specification: Luxurious Sticky Note Todo App

## 1. Project Overview
The objective is to create a visually stunning, user-friendly Todo application that moves beyond the standard list format. The app uses a "Sticky Note" metaphor to organize tasks, providing a tactile and organized feel.

## 2. Design Requirements
- **Theme**: "Luxurious & Minimal"
- **Key Visual Elements**:
  - Glassmorphism (blur, semi-transparent backgrounds)
  - Colorful note variations (Pastel palette: Yellow, Pink, Blue, Green, Purple, Orange)
  - Interactive rotations and 3D-like shadows
  - Smooth transitions (cubic-bezier)
- **Dark Mode**: System should support a seamless toggle between a bright, airy light theme and a deep, premium dark theme.

## 3. Functional Requirements
- **Task Creation**: Users can input text and add it as a new note.
- **Task State**: Users can click a note to toggle its "completed" status (visualized by grayscale/strikethrough).
- **Deletion**: Individual tasks can be deleted via a hover-action button.
- **Filtering**:
  - **All**: Show every task.
  - **Active**: Show only incomplete tasks.
  - **Completed**: Show only finished tasks.
- **Persistence**: Data must persist across browser sessions using `localStorage`.

## 4. Technical Constraints
- **Architecture**: No-build, vanilla frontend (Single Page Application).
- **Performance**: Zero external dependencies (except font assets).
- **Environment**: Must run on port 5000 and bind to 0.0.0.0 for Replit compatibility.
- **Browser Support**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge).
