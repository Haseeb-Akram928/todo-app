# 📝 Todo App with Dark Mode

A sleek and responsive **Todo application** built with **React**, featuring:

- 🌙 Dark/Light mode toggle
- 📌 Task filtering (All / Active / Completed)
- 🗑 Clear completed tasks
- 💾 Tasks and theme are saved in the browser

![App Screenshot - Dark Mode](./public/screenshot-dark.png)

---

## 🚀 Features

- **Add Tasks** – Type a todo and press Enter
- **Mark Complete** – Toggle tasks as done or undone
- **Delete Tasks** – Remove a single todo
- **Filter View** – Show all, only active, or only completed tasks
- **Items Left** – See how many todos are still open
- **Clear Completed** – Remove all completed todos in one click
- **Light/Dark Theme** – Switch between light and dark modes
- **Keyboard Support** – Every control can be reached and used without a mouse

---

## 🛠 Tech Stack

- **React 19** – Frontend framework
- **Vite** – Dev server and build tool
- **CSS3** – Custom styling with responsive design
- **JavaScript (ES6)** – Core logic and state management
- **Vitest** and **Testing Library** – Tests

---

## ⚙️ Getting Started

You need [Node.js](https://nodejs.org/) 24 (24.15 or newer) and npm.

```bash
git clone https://github.com/Haseeb-Akram928/todo-app.git
cd todo-app
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

| Script            | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally     |
| `npm run lint`    | Checks the code with ESLint             |
| `npm test`        | Runs the tests once                     |

---

## 📂 Project Structure

```text
public/              favicon and README screenshot
src/
├── assets/images/   icons and background images
├── Components/
│   ├── Header.jsx   title and theme toggle
│   ├── Input.jsx    field for a new todo
│   ├── Tasks.jsx    list of todos
│   ├── Task.jsx     a single todo
│   └── Footer.jsx   counter, filters and "Clear Completed"
├── App.jsx          state and logic
├── App.css          styles
├── App.test.jsx     tests
├── main.jsx         entry point
├── setupTests.js    test setup
└── storage.js       saves and loads tasks and theme
```

---

## 📌 Good to Know

Tasks are stored in the `localStorage` of your browser. They are not synced between browsers or devices, and
clearing the site data deletes them. Use the app in one tab at a time: a second open tab overwrites the tasks
saved by the first.
