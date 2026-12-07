import Exercise01 from "./exercises/Exercise01.jsx"
import Exercise02 from "./exercises/Exercise02.jsx"
import Exercise03 from "./exercises/Exercise03.jsx"
import Exercise04 from "./exercises/Exercise04.jsx"
import Exercise05 from "./exercises/Exercise05.jsx"
import Exercise06 from "./exercises/Exercise06.jsx"
import Exercise07 from "./exercises/Exercise07.jsx"
import Exercise08 from "./exercises/Exercise08.jsx"
import Exercise09 from "./exercises/Exercise09.jsx"
import Exercise10 from "./exercises/Exercise10.jsx"
import CourseRegistration from "./components/CourseRegistration.jsx"

function Section({ title, children }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-lg font-semibold text-blue-700">{title}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">JSX Gym</h1>

      <Section title="01 — One root">
        <Exercise01 />
      </Section>
      <Section title="02 — Close every tag">
        <Exercise02 />
      </Section>
      <Section title="03 — HTML attribute conversion">
        <Exercise03 />
      </Section>
      <Section title="04 — Dynamic greeting">
        <Exercise04 />
      </Section>
      <Section title="05 — Attribute expressions">
        <Exercise05 />
      </Section>
      <Section title="06 — Expression vs statement">
        <Exercise06 />
      </Section>
      <Section title="07 — Fragment practice">
        <Exercise07 />
      </Section>
      <Section title="08 — Style object">
        <Exercise08 />
      </Section>
      <Section title="09 — Tailwind conditional class">
        <Exercise09 />
      </Section>
      <Section title="10 — Arrays and comments">
        <Exercise10 />
      </Section>
      <h2 className="pt-4 text-2xl font-bold">Part B — HTML to JSX</h2>
      <CourseRegistration />
    </main>
  )
}

export default App
