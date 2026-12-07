function Exercise06() {
  const score = 72

  // JSX can only hold expressions, so the if statement runs before return
  let result
  if (score >= 60) {
    result = "Pass"
  } else {
    result = "Retry"
  }

  return (
    <div>
      <p>Score: {score}</p>
      <p>With if before return: {result}</p>
      <p>With a ternary: {score >= 60 ? "Pass" : "Retry"}</p>
    </div>
  )
}

export default Exercise06
