function Exercise08() {
  const isUrgent = true
  const borderColor = isUrgent ? "crimson" : "seagreen"

  const noticeStyle = {
    backgroundColor: "#fef9c3",
    padding: "16px",
    borderRadius: "8px",
    border: `3px solid ${borderColor}`,
  }

  return <div style={noticeStyle}>Assignments are due Tuesday at 23:59.</div>
}

export default Exercise08
