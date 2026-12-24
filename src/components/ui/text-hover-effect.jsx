export function TextHoverEffect({ text }) {
  return (
    <div className="text-hover-effect" role="img" aria-label={text}>
      <span aria-hidden="true">{text}</span>
    </div>
  )
}
