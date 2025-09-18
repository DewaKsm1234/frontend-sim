export default function FloorButtons({ floors, onSelect, isMoving }) {
  return (
    <div className="button-grid">
      {floors.map((f) => (
        <button
          key={f}
          onClick={() => onSelect(f)}
          className="floor-btn"
          disabled={isMoving} // disable when elevator is moving
        >
          {f}
        </button>
      ))}
      {/* <button className="alarm-btn" disabled={isMoving}>
        ALARM
      </button> */}
    </div>
  );
}
