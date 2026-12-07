import Exercise01 from "./exercises/Exercise01.jsx"
import Exercise02 from "./exercises/Exercise02.jsx"
import Exercise03 from "./exercises/Exercise03.jsx"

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
    </main>
  )
}

export default App
