import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import {
  setCurrentCoaches,
  setCurrentCoachNameRedux,
} from "./Redux/slices/coachSlice";
import "./New.css";
import CoachCard from "./components/CoachCard";

const Users = () => {
  const [currentCoaches, SetCurrentCoaches] = useState([]);
  const [currentTable, setCurrentTable] = useState([]);

  const [userCoachName, setUserCoachName] = useState(" ");
  const dispatch = useDispatch();

  const coaches = useSelector((state) => state.coachArr.CoachArr);

  const currentTeamId = useSelector((state) => state.user.userID);

  console.log("this is currentTeam Id", currentTeamId);

  const ballContainerRef = useRef(null);

  const [currentTeam, setCurrentTeam] = useState([]);
  const [currentTeamName, setCurrentTeamName] = useState(" ");
  const [currentselectedTeamId, setCurrentselectedTeamID] = useState("");
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [showTeamName, setShowTeamName] = useState(" ");

  const [selectedCoachIds, setSelectedCoachIds] = useState([]);

  const [one, setOne] = useState(true);
  const [two, setTwo] = useState(true);
  const [three, setThree] = useState(true);
  const [four, setFour] = useState(true);
  const [five, setFive] = useState(true);
  const [six, setSix] = useState(true);

  const [topBallPositions, setTopBallPositions] = useState({
    1: { top: 10, left: 39 },
    2: { top: 20, left: 130 },
    3: { top: 24, left: 216 },
  });

  useEffect(() => {
    setInterval(async () => {
      await handleCoachData();
      await handleTableData();
    }, 1500);

    const handleCoachData = async () => {
      const coachUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetLuckyDrawCoach?ID=1&type=json`;
      try {
        let response = await axios.get(coachUrl);
        console.log("this is for coach ==>", response.data.Data);
        let arr = response.data.Data;
        let nwarr = arr.filter((val) => val.isActive != false);
        dispatch(setCurrentCoaches(nwarr));
        SetCurrentCoaches(response.data.Data);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    const handleTableData = async () => {
      const TableUrl = `https://staging.cricket-21.com/cricketapi/api/luckyDraw/GetLuckyDrawData?id=1&type=json`;
      try {
        let response = await axios.get(TableUrl);
        console.log("this is for table == >", response.data.RightSideData);
        console.log("this is for table == >", response.data.CurrentTeam);
        let arr = response.data.CurrentTeam;
        if (arr.length == 0) {
          setCurrentTeamName(" ");
        }
        arr.forEach((val) => {
          setCurrentTeamName(val.TeamName);
          setCurrentselectedTeamID(val.TeamID);
          console.log(
            "this is the current selected team id",
            currentselectedTeamId
          );
        });
        let nwarr = response.data.CurrentCoach;
        nwarr.forEach((val) => {
          setUserCoachName(val.CoachName);
        });
        if (nwarr.length == 0) {
          setUserCoachName(" ");
        }
        setCurrentTeam(response.data.CurrentTeam);
        setCurrentTable(response.data.RightSideData);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    if (currentTeamId == 1) {
      setShowTeamName("MUMBAI");
    } else if (currentTeamId == 2) {
      setShowTeamName("CHENNAI");
    } else if (currentTeamId == 3) {
      setShowTeamName("HYDERABAD");
    } else if (currentTeamId == 4) {
      setShowTeamName("DELHI");
    } else if (currentTeamId == 5) {
      setShowTeamName("BHUBANESWAR");
    } else if (currentTeamId == 6) {
      setShowTeamName("BENGALURU");
    }

    document.addEventListener("DOMContentLoaded", function () {
      // Automatically find all stamp elements and trigger the animation
      document.querySelectorAll(".stamp").forEach((stamp) => {
        // Make the stamp visible
        stamp.style.display = "block";
        // Trigger the scale animation after a short delay
        setTimeout(() => {
          stamp.classList.add("show"); // Ensure your CSS defines the .stamp.show animation
        }, 1000);
      });
    });
  }, []);

  console.log(currentTable);
  console.log(currentCoaches);

  const handleUpdateCoach = async (val, id) => {
    // if check compulsory ......currentTeamId == selectedTeamID... this is one validation .......
    if (currentTeamId == currentselectedTeamId) {
      if (userCoachName == " " && currentTeamName !== " ") {
        // shuffleBalls(true);

        if (id >= 0 && id <= 2) {
          const targetPositions = {
            1: { top: 120, left: 40 }, // Matches ball-6 position
            2: { top: 117, left: 121 }, // Matches ball-5 position
            3: { top: 120, left: 210 }, // Matches ball-4 position
          };

          setTopBallPositions((prev) => ({
            ...prev,
            [id + 1]: targetPositions[id + 1],
          }));
        }

        if (id == 0) {
          setOne(false);
        } else if (id == 1) {
          setTwo(false);
        } else if (id == 2) {
          setThree(false);
        } else if (id == 3) {
          setFour(false);
        } else if (id == 4) {
          setFive(false);
        } else if (id == 5) {
          setSix(false);
        }

        setSelectedCoach(val.CoachID);
        console.log("this is the val.....", val);
        setSelectedCoachIds((prev) => {
          if (!prev.includes(val.CoachID)) {
            const newIds = [...prev, val.CoachID];
            console.log("Updated selectedTeamIds:", newIds);
            return newIds;
          }
          return prev;
        });

        dispatch(setCurrentCoachNameRedux(val.CoachName));
        const apiUrl = `https://staging.cricket-21.com/cricketapi/api/luckyDraw/UpdateLuckyDrawCoach?id=1&TeamID=${currentselectedTeamId}&CoachID=${val.CoachID}&order=${val.BallId}&CoachName=${val.CoachName}&CoachUrl=${val.CoachUrl}&isActive=0&isCurrent=1&type=json`;
        try {
          const response = await axios.get(apiUrl);
          console.log(response.data);
        } catch (error) {
          console.error("API Error:", error);
        }
      } else {
        alert("The Coach has already been selected");
      }
    }
  };

  const shuffleBalls = (animate) => {
    if (!ballContainerRef.current) return;

    const balls = ballContainerRef.current.querySelectorAll(
      ".rugby-ball:not(.bowl-front)"
    );

    // Store the original positions of each ball
    const originalPositions = Array.from(balls).map((ball) => ({
      top: ball.style.top,
      left: ball.style.left,
    }));

    // Shuffle positions
    const newPositions = [...originalPositions];
    shuffleArray(newPositions);

    if (animate) {
      ballContainerRef.current.classList.add("animating");

      balls.forEach((ball) => {
        ball.style.transition = "all 0s";
        ball.style.zIndex = "20";
      });

      balls.forEach((ball, index) => {
        const randomHeight = -Math.random() * 10;
        const randomRotation = 180 + Math.random() * 180;
        const delay = index * 120;

        setTimeout(() => {
          ball.style.transition =
            "transform 0.6s cubic-bezier(0.2, 0.8, 0.3, 1.2)";
          ball.style.transform = `translateY(${randomHeight}px) rotate(${randomRotation}deg) scale(1.1)`;
        }, delay);

        setTimeout(() => {
          ball.style.transition = "left 0.5s ease-out, top 0.5s ease-out";
          ball.style.left = newPositions[index].left;
          ball.style.top = `calc(${newPositions[index].top} - 50px)`;
        }, delay + 600);

        setTimeout(() => {
          ball.style.transition =
            "transform 0.5s cubic-bezier(0.2, 0.8, 0.3, 1.2), top 0.5s cubic-bezier(0.2, 0.8, 0.3, 1.2)";
          ball.style.transform = "translateY(0) rotate(360deg) scale(1)";

          // **Ensure balls return to their original positions**
          ball.style.top = originalPositions[index].top;
          ball.style.left = originalPositions[index].left;
        }, delay + 1100);

        setTimeout(() => {
          ball.style.transition = "";
          ball.style.zIndex = "10";
        }, delay + 1700);
      });

      setTimeout(() => {
        ballContainerRef.current.classList.remove("animating");
      }, balls.length * 120 + 1700);
    } else {
      // If no animation, directly reset to original positions
      balls.forEach((ball, index) => {
        ball.style.top = originalPositions[index].top;
        ball.style.left = originalPositions[index].left;
      });
    }
  };

  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  // console.log("this is current TeamName", currentTeamName);

  // console.log("this is current team id", currentselectedTeamId);

  // console.log("coach selected for mumbai", userCoachName);

  return (
    <div className="container-fluid p-0">
      <h1 className="user_login">{showTeamName}</h1>
      <img
        src={require("../src/assets/Images/bg_banner.png")}
        className="w-100"
        style={{ position: "absolute" }}
        alt=""
      />
      <div className="row g-0 flex-column flex-md-row">
        {/* Left Panel */}
        <div className="col-12 col-md-8 left-panel d-flex flex-column align-items-center justify-content-center position-relative">
          <img
            src={require("../src/assets/Images/rplogo.png")}
            style={{
              position: "absolute",
              top: 0,
              zIndex: 1,
              height: "29%",
              left: "0px",
            }}
            className="w-20 hide-on-small-screen"
            alt=""
          />
          <img
            src={require("../src/assets/Images/bg 1.png")}
            style={{
              position: "absolute",
              bottom: 0,
              height: "100%",
              zIndex: 0,
            }}
            className="w-100"
            alt=""
          />
          <img
            width="15%"
            style={{ zIndex: 10 }}
            className="mb-4"
            src={require("../src/assets/Images/coach.png")}
            alt=""
          />

          {/* this is for balls */}
          <div
            className="ball-container"
            ref={ballContainerRef}
            style={{
              opacity: currentTeamId == currentselectedTeamId ? 1 : 0.4,
            }}
          >
            <div
              className="rugby-ball ball-1"
              style={{
                width: 97,
                height: 121,
                top: topBallPositions[1].top,
                left: topBallPositions[1].left,
                zIndex: topBallPositions[1].top === 120 ? 11 : 10, // Increase z-index when moved
                transition: "all 1s ease-in-out", // Add transition
                zIndex: 8,
              }}
            >
              {coaches.length > 5 && (
                <img
                  onClick={() => handleUpdateCoach(coaches[5], 5)}
                  src={coaches.length >= 6 ? coaches[5].CoachballUrl : ""}
                  alt="Rugby ball"
                  className={six ? "ball_click" : "d-none"}
                  style={{
                    cursor:
                      currentTeamId == currentselectedTeamId
                        ? "pointer"
                        : "not-allowed",
                  }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-2"
              style={{
                width: 95,
                height: 111,
                top: topBallPositions[2].top,
                left: topBallPositions[2].left,
                zIndex: topBallPositions[2].top === 117 ? 11 : 10,
                transition: "all 1s ease-in-out",
                zIndex: 8,
              }}
            >
              {coaches.length > 4 && (
                <img
                  onClick={() => handleUpdateCoach(coaches[4], 4)}
                  src={coaches.length >= 5 ? coaches[4].CoachballUrl : ""}
                  alt="Rugby ball"
                  className={five ? "ball_click" : "d-none"}
                  style={{
                    cursor:
                      currentTeamId == currentselectedTeamId
                        ? "pointer"
                        : "not-allowed",
                  }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-3"
              style={{
                width: 98,
                height: 117,
                top: topBallPositions[3].top,
                left: topBallPositions[3].left,
                zIndex: topBallPositions[3].top === 120 ? 11 : 10,
                transition: "all 1s ease-in-out",
                zIndex: 8,
              }}
            >
              {coaches.length > 3 && (
                <img
                  onClick={() => handleUpdateCoach(coaches[3], 3)}
                  src={coaches.length >= 4 ? coaches[3].CoachballUrl : ""}
                  alt="Rugby ball"
                  className={four ? "ball_click" : "d-none"}
                  style={{
                    cursor:
                      currentTeamId == currentselectedTeamId
                        ? "pointer"
                        : "not-allowed",
                  }}
                />
              )}
            </div>

            {/* Bottom Row Balls */}
            <div
              className="rugby-ball ball-4"
              style={{
                width: 97,
                height: 111,
                top: 120,
                left: 210,
                zIndex: 8,
                display: topBallPositions[3].top === 120 ? "none" : "block", // Hide when replaced
              }}
            >
              {coaches.length > 2 && (
                <img
                  onClick={() => handleUpdateCoach(coaches[2], 2)}
                  src={coaches.length >= 3 ? coaches[2].CoachballUrl : ""}
                  alt="Rugby ball"
                  className={three ? "ball_click" : "d-none"}
                  style={{
                    cursor:
                      currentTeamId == currentselectedTeamId
                        ? "pointer"
                        : "not-allowed",
                  }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-5"
              style={{
                width: 99,
                height: 116,
                top: 117,
                left: 121,
                zIndex: 8,
                display: topBallPositions[2].top === 117 ? "none" : "block",
              }}
            >
              {coaches.length > 1 && (
                <img
                  onClick={() => handleUpdateCoach(coaches[1], 1)}
                  src={coaches.length >= 2 ? coaches[1].CoachballUrl : ""}
                  alt="Rugby ball"
                  className={two ? "ball_click" : "d-none"}
                  style={{
                    cursor:
                      currentTeamId == currentselectedTeamId
                        ? "pointer"
                        : "not-allowed",
                  }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-6"
              style={{
                width: 95,
                height: 110,
                top: 120,
                left: 40,
                zIndex: 8,
                display: topBallPositions[1].top === 120 ? "none" : "block",
              }}
            >
              {coaches.length > 0 && (
                <img
                  onClick={() => handleUpdateCoach(coaches[0], 0)}
                  src={coaches.length >= 1 ? coaches[0].CoachballUrl : ""}
                  alt="Rugby ball"
                  className={one ? "ball_click" : "d-none"}
                  style={{
                    cursor:
                      currentTeamId == currentselectedTeamId
                        ? "pointer"
                        : "not-allowed",
                  }}
                />
              )}
            </div>
            <div
              className="rugby-ball bowl-front"
              style={{ width: 400, height: 195, top: 49, left: -35 }}
            >
              <img
                src={require("../src/assets/Images/bowl front 1.png")}
                alt="Main bowl"
              />
            </div>
          </div>
          <div
            style={{ zIndex: 10 }}
            className="button-container d-flex flex-column align-items-center"
          ></div>
        </div>
        {/* Right Panel */}
        <div className="col-12 col-md-4 right-panel">
          <div className="mt-3 mb-1 d-flex justify-content-center">
            <img
              width="20%"
              src={require("../src/assets/Images/coach2.png")}
              style={{ zIndex: 10 }}
              alt=""
            />
          </div>
          <div className="coach-grid" style={{ marginTop: "10px" }}>
            {/* Coach Cards */}
            {currentTable.map((val, index) => (
              <CoachCard key={index} val={val} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
