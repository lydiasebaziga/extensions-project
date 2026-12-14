import Toggle from "./Toggle";

export default function Card({
  logo,
  name,
  description,
  isActive,
  onToggle,
  onRemove,
}) {
  return (
    <div className="card1">
      <div className="parrent">
      <div className="logo-card">
        <img src={logo} alt={name} />
      </div>

      <div className="card2">
        <h2>{name}</h2>
        <p>{description}</p>
      </div>
    </div>

      <div className="card3">
        <button onClick={onRemove}>Remove</button>
        <Toggle checked={isActive} onChange={onToggle} />
      </div>
    </div>
  );
}
