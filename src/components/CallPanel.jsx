export default function CallPanel({ isMoving, onMoveToFloor }) {
  return (
    <div className="call-panel">
      {/* Go to top floor */}
      <button
        className="arrow-btn"
        disabled={isMoving}
        onClick={() => onMoveToFloor(5)} // 👈 Top floor
      >
        ↑
      </button>

      {/* Go to ground floor */}
      <button
        className="arrow-btn"
        disabled={isMoving}
        onClick={() => onMoveToFloor(0)} // 👈 Ground floor
      >
        ↓
      </button>
    </div>
  );
}
