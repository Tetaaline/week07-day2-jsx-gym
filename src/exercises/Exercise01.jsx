// A component must return one root element, so the two tags get a parent
function WithParent() {
  return (
    <header>
      <h1 className="text-xl font-bold">Welcome</h1>
      <p>React Class</p>
    </header>
  )
}

// A Fragment groups them without adding an extra element to the page
function WithFragment() {
  return (
    <>
      <h1 className="text-xl font-bold">Welcome</h1>
      <p>React Class</p>
    </>
  )
}

function Exercise01() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <p className="text-sm text-gray-500">With a &lt;header&gt; parent:</p>
        <WithParent />
      </div>
      <div>
        <p className="text-sm text-gray-500">With a Fragment:</p>
        <WithFragment />
      </div>
    </div>
  )
}

export default Exercise01
