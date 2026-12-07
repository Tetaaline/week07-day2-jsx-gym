function Exercise02() {
  return (
    <div className="flex max-w-sm flex-col gap-3 rounded border p-4">
      <img src="/images/react-class.svg" alt="Contact avatar" width="64" height="64" />
      <p>
        Teta Aline
        <br />
        Kigali, Rwanda
      </p>
      <input type="email" placeholder="Your email" className="rounded border p-2" />
      <ul className="list-disc pl-5">
        <li>Phone: +250 788 000 000</li>
        <li>GitHub: Tetaaline</li>
      </ul>
    </div>
  )
}

export default Exercise02
