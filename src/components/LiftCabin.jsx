import FloorDisplay from "./FloorDisplay";


export default function LiftCabin({ floor, direction, doorOpen }) {
  return (
    <div className="lift-box">
      {/* Digital Display above cabin */}
      <FloorDisplay floor={floor} direction={direction} className="lift-display" />

      {/* Doors */}
      <div className="lift-doors">
        <div className={`door left-door ${doorOpen ? "open" : "close"}`} />
        <div className={`door right-door ${doorOpen ? "open" : "close"}`} />
      </div>
    </div>
  );
}
