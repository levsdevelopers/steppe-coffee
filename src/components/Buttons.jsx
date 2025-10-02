export default function Buttons({ label, onClick }) {
  return (
    <button onClick={onClick} className="btn-link">
      {label}
    </button>
  );
}
