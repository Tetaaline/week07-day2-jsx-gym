const course = "Advanced Frontend"
const seats = 8
const imagePath = "/images/bootcamp.jpg"

function register() {
  alert("Registration clicked")
}

function CourseRegistration() {
  return (
    <section className="registration flex max-w-md flex-col gap-2 rounded-lg bg-white p-5 shadow" tabIndex={0}>
      <h2 className="text-lg font-semibold text-blue-700">Registration</h2>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" required className="rounded border p-2" />
      <img src={imagePath} alt="Students learning" className="rounded" />
      <p>Course: {course}</p>
      <p>Seats left: {seats}</p>
      <button onClick={register} className="rounded bg-blue-600 p-2 text-white">
        Join
      </button>
      <br />
    </section>
  )
}

export default CourseRegistration
