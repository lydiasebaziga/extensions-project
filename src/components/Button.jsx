export default function Button({ label, isSelected, onClick }) {
  return (
    <button className={isSelected ? "selected" : ""} onClick={onClick}>
      {label}
    </button>
  );
}
