

export default function FloorDisplay({ floor, direction, className }) {
  return (
    <div className={`led-display ${className || ""}`}>
      {floor} {direction}
    </div>
  );
}
