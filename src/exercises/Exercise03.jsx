function Exercise03() {
  function handleClick() {
    alert("Send button clicked")
  }

  return (
    <form className="flex max-w-sm flex-col gap-2">
      <label htmlFor="ex3-name">Name</label>
      <input id="ex3-name" type="text" className="rounded border p-2" />

      <label htmlFor="ex3-email">Email</label>
      <input id="ex3-email" type="email" className="rounded border p-2" />

      <p tabIndex={0} className="text-sm text-gray-500">
        This note can be reached with the Tab key.
      </p>

      <button type="button" onClick={handleClick} className="rounded bg-blue-600 p-2 text-white">
        Send
      </button>
    </form>
  )
}

export default Exercise03
