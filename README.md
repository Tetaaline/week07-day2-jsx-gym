# JSX Gym

Class session: Week 7, Day 2 (Tuesday): JSX Syntax & Rendering Elements

## What it does

Ten small JSX exercises, each in its own component in `src/exercises/`, plus one HTML-to-JSX conversion. All of them show on one page in labelled sections.

| # | Exercise | What it shows |
| --- | --- | --- |
| 01 | One root | Two tags wrapped in a `<header>` parent, and the same with a Fragment |
| 02 | Close every tag | Contact card with self-closed `<img />`, `<input />`, `<br />` and a closed list |
| 03 | HTML attribute conversion | Form using `className`, `htmlFor` (matching input ids), `tabIndex` and `onClick` |
| 04 | Dynamic greeting | "Hello, NAME from CITY" and next year worked out with `{year + 1}` |
| 05 | Attribute expressions | Image with `src={...}`, an `alt` built with a template string, `width` and `height` |
| 06 | Expression vs statement | Pass/Retry worked out with `if` before `return`, then with a ternary |
| 07 | Fragment practice | `<h2>`, `<p>` and `<ul>` with no extra `<div>` |
| 08 | Style object | Notice box with `backgroundColor`, `padding`, `borderRadius` and a dynamic border colour |
| 09 | Tailwind conditional class | Badge that is green when `isActive` is true and grey otherwise |
| 10 | Arrays and comments | Three technologies rendered with `map()` and stable keys, plus a JSX comment |

**Part B:** `src/components/CourseRegistration.jsx` converts the registration HTML to JSX. The course, seats and image path go in through `{}`, the button uses `onClick={register}`, and every tag is closed.

The photo at `public/images/bootcamp.jpg` is a placeholder. Replace it with any photo that has the same name.

## How to run

```bash
npm install
npm run dev
```

Then open the link Vite prints (usually http://localhost:5173).

## Author

Teta Aline
