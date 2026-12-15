# Dev Stack

Dev Stack is a simple web application where developers can explore popular programming languages, frameworks, databases, and tools, and pick items to build their own custom tech stack.

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- Local JSON (`/data.json`) with React `Suspense` and `use`

## Key Features

- **Technology Catalog Grid:** Displays 12 curated technologies with logos, badges, descriptions, categories, skill levels, and ratings loaded from local JSON data.
- **Interactive Stack Builder (`Your Stack`):** Allows users to add technologies to their stack, remove individual items, or clear all selected items at once.
- **Responsive Navigation & Footer:** Includes a sticky desktop navbar, a mobile navbar with a hamburger menu, and a clean multi-column footer.

## Submission Details

- **GitHub Repository Link:** https://github.com/Mushfiqur441/assinement-1
- **Live Site Link:** https://your-live-site-link.example.com

---

## React Questions & Answers

### 1. What is JSX, and why is it used in React?
JSX (JavaScript XML) is a syntax that lets you write HTML-like markup directly inside JavaScript/TypeScript code. It is used in React because it makes UI structure easier to read and write while letting you embed JavaScript expressions and component logic in one place.

### 2. What is the difference between props and state?
Props are inputs passed from a parent component to a child component and are read-only inside the child. State is data managed inside a component that can change over time (like the selected `stack` list) and triggers a re-render when updated.

### 3. What does the `useState` hook do, and where did you use it in this project?
`useState` creates and updates reactive state variables inside a functional component. In this project, I used it in `Languages` to store the selected technologies in `stack` (`useState<Ilanguages[]>([])`) and in `Navbar` to toggle the mobile menu (`menuOpen`).

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?
`useEffect` runs side effects (such as fetching data or syncing with external systems) after rendering. In this project, I did not actually need `useEffect` to load `/data.json` because I fetched the JSON data with a promise (`languagesPromise`) and read it directly inside the `Languages` component using React's `use` hook wrapped in `<Suspense>`.

### 5. Why does every item in a `.map()` list need a unique `key` prop?
React uses the `key` prop to track which list items were added, changed, or removed between renders. A unique key helps React update the DOM accurately and efficiently without mixing up item state or positions.

### 6. What is conditional rendering? Show one place you used it (example: the empty stack message).
Conditional rendering means showing or hiding UI elements based on a condition (such as `&&` or a ternary operator). In `Languages`, I used `{stack.length > 0 && (<button onClick={() => setStack([])}>Remove All</button>)}` so the "Remove All" button only appears when at least one technology is in the stack.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?
A parent passes data to a child through props (for example, `App` passes `languagespromise={promise}` to `Languages`). A child sends data or events back to the parent by calling a callback function passed down as a prop from the parent.
