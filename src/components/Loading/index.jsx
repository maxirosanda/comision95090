import "./index.css"

function Loading({ text = "Cargando..." }) {
  return (
    <div className="loading">
      <span className="loading__spinner" aria-hidden="true"></span>
      {text && <p className="loading__text">{text}</p>}
    </div>
  )
}

export default Loading