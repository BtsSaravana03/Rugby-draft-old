import React, { useState, useEffect } from "react";
import "../New.css";

const PickOrderCard = ({ val }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showStamp, setShowStamp] = useState(false);

  useEffect(() => {
    if (val.TeamName) {
      // Start thunder animation
      setIsAnimating(true);

      // Show stamp after 1s
      const stampTimer = setTimeout(() => setShowStamp(true), 1000);

      // Reset thunder after 3s
      const animationTimer = setTimeout(() => setIsAnimating(false), 3000);

      return () => {
        clearTimeout(stampTimer);
        clearTimeout(animationTimer);
      };
    }
  }, [val.TeamName]);

  return (
    <div className="coach-card">
      {/* <div className="coach-team">{val.TeamName?.toUpperCase()}</div> */}
      <div className="coach-img">
        <img
          src={require("../assets/empty.png")}
          alt="coach"
          // className={`thunder_animation ${
          //   isAnimating ? "animating-thunder" : ""
          // }`}
          style={{
            opacity: val.TeamId ? 1 : 0.3,
          }}
        />
        {/* {val.TeamName != null && ( */}
        <img
          className={`stamp ${showStamp ? "show" : ""}`}
          src={
            val.TeamStamp != null
              ? val.TeamStamp
              : require("../assets/empty.png")
          }
          alt="team stamp"
        />
        {/* )} */}
      </div>
      <div className="coach-name"> FRANCHISE {val.pickorderid}</div>
    </div>
  );
};

export default PickOrderCard;
