function Badge({ isActive }) {
  return (
    <span className={`rounded-full border px-3 py-1 text-sm font-medium ${isActive ? "text-green-700" : "text-gray-500"}`}>
      {isActive ? "Active" : "Inactive"}
    </span>
  )
}

function Exercise09() {
  return (
    <div className="flex gap-3">
      <Badge isActive={true} />
      <Badge isActive={false} />
    </div>
  )
}

export default Exercise09
