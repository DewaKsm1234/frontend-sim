// import { useState } from "react";
// import "./App.css";

// export default function App() {
//   const [stats, setStats] = useState({
//     totalDoorOpen: 0,
//     totalDoorClose: 0,
//     totalDistance: 0,
//     currentFloor: 1,
//     direction: "↑",
//   });
//   const [doorOpen, setDoorOpen] = useState(false);

//   const moveToFloor = (targetFloor) => {
//     if (targetFloor === stats.currentFloor) return;
  
//     const distance = Math.abs(targetFloor - stats.currentFloor) * 10;
  
//     // Update travel-related stats first (no door counts yet)
//     setStats((prev) => ({
//       ...prev,
//       totalDistance: prev.totalDistance + distance,
//       currentFloor: targetFloor,
//       direction: targetFloor > prev.currentFloor ? "↑" : "↓",
//     }));
  
//     // Open the door when lift reaches the floor
//     setDoorOpen(true);
//     setStats((prev) => ({ ...prev, totalDoorOpen: prev.totalDoorOpen + 1 }));
  
//     // Close doors after 2s
//     setTimeout(() => {
//       setDoorOpen(false);
//       setStats((prev) => ({ ...prev, totalDoorClose: prev.totalDoorClose + 1 }));
//     }, 2000);
//   };
  

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-900 ">
//       <div className= "UIcontainer">
//       <div className="elevator-container">
//         {/* LED Floor Display */}
//         <div className="led-display">
//           {stats.currentFloor} {stats.direction}
//         </div>

//         {/* Floor Buttons */}
//         <div className="button-grid">
//           {[0,1,2,3,4,5].map((f) => (
//             <button
//               key={f}
//               onClick={() => moveToFloor(f)}
//               className="floor-btn"
//             >
//               {f}
//             </button>
//           ))}
//           <button className="alarm-btn">ALARM</button>
//         </div>

//         {/* Stats */}
//         <div className="text-left text-sm">
//           <p>Total Door Opens: {stats.totalDoorOpen}</p>
//           <p>Total Door Closes: {stats.totalDoorClose}</p>
//           <p>Total Distance: {stats.totalDistance} ft</p>
//         </div>

          
    
//       </div>
//               {/* Outside Call Panel (Up/Down Buttons) */}
//           <div className="call-panel">
//             <button className="arrow-btn">↑</button>
//             <button className="arrow-btn">↓</button>
//           </div>

//             {/* Lift Cabin with Digital Display */}
//           <div className="lift-box">
//             {/* Digital Floor Display above lift */}
//             <div className="lift-display">
//               {stats.currentFloor} {stats.direction}
//             </div>

//             {/* Lift Doors */}
//             <div className="lift-doors">
//               <div className={`door left-door ${doorOpen ? "open" : ""}`}></div>
//               <div className={`door right-door ${doorOpen ? "open" : ""}`}></div>
//             </div>
//           </div>

//       </div>
      
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import "./App.css";

import FloorDisplay from "./components/FloorDisplay";
import FloorButtons from "./components/FloorButtons";
import StatsPanel from "./components/StatsPanel";
import CallPanel from "./components/CallPanel";
import LiftCabin from "./components/LiftCabin";

export default function App() {
  const [stats, setStats] = useState({
    totalDoorOpen: 0,
    totalDoorClose: 0,
    totalDistance: 0,
    currentFloor: 1,
    direction: "↑",
  });
  const [doorOpen, setDoorOpen] = useState(false);
  const [isMoving, setIsMoving] = useState(false); // new state to track movement
  const intervalRef = useRef(null); // to store interval id


  const moveToFloor = (targetFloor) => {
    if (isMoving || targetFloor === stats.currentFloor) return;
  
    setIsMoving(true);
  
    const step = targetFloor > stats.currentFloor ? 1 : -1;
  
    // Set direction once
    setStats((prev) => ({
      ...prev,
      direction: step > 0 ? "↑" : "↓",
    }));
  
    // Clear any existing interval to be safe
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  
    intervalRef.current = setInterval(() => {
      setStats((prev) => {
        const nextFloor = prev.currentFloor + step;
        const distance = Math.abs(nextFloor - prev.currentFloor) * 10;
  
        if (nextFloor === targetFloor) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
  
          setDoorOpen(true);
  
          const updatedStats = {
            ...prev,
            currentFloor: targetFloor,
            totalDistance: prev.totalDistance + distance,
            totalDoorOpen: prev.totalDoorOpen + 1,
          };
  
          setTimeout(() => {
            setDoorOpen(false);
            updatedStats.totalDoorClose += 1;
            setIsMoving(false);
          }, 2000);
  
          return updatedStats;
        }
  
        return {
          ...prev,
          currentFloor: nextFloor,
          totalDistance: prev.totalDistance + distance,
        };
      });
    }, 600);
  };
  
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);  


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="UIcontainer flex gap-8">
        {/* Control panel */}
        <div className="elevator-container">
          <FloorDisplay floor={stats.currentFloor} direction={stats.direction} />
          <FloorButtons floors={[0, 1, 2, 3, 4, 5]} onSelect={moveToFloor} />
          <StatsPanel
            totalDoorOpen={stats.totalDoorOpen}
            totalDoorClose={stats.totalDoorClose}
            totalDistance={stats.totalDistance}
          />
        </div>

        {/* Outside Call Panel */}
        <CallPanel isMoving={isMoving} onMoveToFloor={moveToFloor} />

        {/* Cabin */}
        <LiftCabin
          floor={stats.currentFloor}
          direction={stats.direction}
          doorOpen={doorOpen}
        />
      </div>
    </div>
  );
}

