const Loader = ({ message }) => {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      {message && <span className="loader-text">{message}</span>}
    </div>
  )
}

export default Loader