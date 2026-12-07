function Exercise10() {
  const technologies = [
    { id: "react", name: "React" },
    { id: "vite", name: "Vite" },
    { id: "tailwind", name: "Tailwind CSS" },
  ]

  return (
    <ul className="list-disc pl-5">
      {/* key uses the id so React can tell the items apart */}
      {technologies.map((tech) => (
        <li key={tech.id}>{tech.name}</li>
      ))}
    </ul>
  )
}

export default Exercise10
