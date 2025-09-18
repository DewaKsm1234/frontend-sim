
export default function StatsPanel({ totalDoorOpen, totalDoorClose, totalDistance }) {
  return (
    <div className="text-left text-sm">
      <p>Total Door Opens: {totalDoorOpen}</p>
      <p>Total Door Closes: {totalDoorClose}</p>
      <p>Total Distance: {totalDistance} ft</p>
    </div>
  );
}
