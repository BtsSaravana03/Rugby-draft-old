import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import {
  setCurrentCoaches,
  setCurrentCoachNameRedux,
} from "./Redux/slices/coachSlice";
import { useNavigate } from "react-router-dom";
import "./New.css";
import { checkSession } from "./scripts/loginServices";
import PickOrderCard from "./components/PickOrderCard";

const PickOrderClient = () => {
  const [currentCoaches, SetCurrentCoaches] = useState([]);
  const [currentTable, setCurrentTable] = useState([]);

  const [userCoachName, setUserCoachName] = useState(" ");
  const dispatch = useDispatch();

  const coaches = useSelector((state) => state.coachArr.CoachArr);

  const currentTeamId = useSelector((state) => state.user.userID);

  // console.log("this is currentTeam Id", currentTeamId);

  const ballContainerRef = useRef(null);
  const navigate = useNavigate();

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
      await handleCheck();
      await handlechecksession();
    }, 1500);

    const handlechecksession = async () => {
      const res = await checkSession(currentTeamId);

      console.log("this is the response from the user id", res);

      if (!res) {
        navigate("/", { replace: true });
      }
    };

    const handleCoachData = async () => {
      const coachUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetPickOrder?ID=1&type=json`;
      try {
        let response = await axios.get(coachUrl);
        // console.log("this is for coach ==>", response.data.Data);
        // let nwarr = arr.filter((val) => val.isActive != false);
        let arr = response.data.Data;
        dispatch(setCurrentCoaches(arr));
        SetCurrentCoaches(response.data.Data);
      } catch (error) {
        console.error("API Error:", error);
      }
    };
    const handleTableData = async () => {
      const TableUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetPickOrderData?ID=1&type=json`;
      try {
        let response = await axios.get(TableUrl);
        // console.log("this is for table == >", response.data.RightSideData);
        // console.log("this is for table == >", response.data.CurrentTeam);
        let arr = response.data.CurrentTeam;
        if (arr.length == 0) {
          setCurrentTeamName(" ");
        }
        arr.forEach((val) => {
          setCurrentTeamName(val.TeamName);
          setCurrentselectedTeamID(val.TeamID);
          // console.log(
          //   "this is the current selected team id",
          //   currentselectedTeamId
          // );
        });
        let nwarr = response.data.CurrentPickOrder;
        nwarr.forEach((val) => {
          setUserCoachName(val.PickOrderID);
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

    const handleCheck = async () => {
      const teamsUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetFranchiseTeam?ID=1&type=json`;
      try {
        let response = await axios.get(teamsUrl);
        // console.log("this is for team ==>", response.data.Data);
        let arr = response.data.Data;
        let nwarr = arr.filter((val) => val.isActive == true);
        if (nwarr.length == 6) {
          setOne(true);
          setTwo(true);
          setThree(true);
          setFour(true);
          setFive(true);
          setSix(true);
        }
        // console.log("this is new array", arr);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    // handleCoachData();
    // handleTableData();

    if (currentTeamId == 1) {
      setShowTeamName("MUMBAI DREAMERS");
    } else if (currentTeamId == 2) {
      setShowTeamName("CHENNAI BULLS");
    } else if (currentTeamId == 3) {
      setShowTeamName("HYDERABAD HEROES");
    } else if (currentTeamId == 4) {
      setShowTeamName("DELHI REDZ");
    } else if (currentTeamId == 5) {
      setShowTeamName("KALINGA BLACK TIGERS");
    } else if (currentTeamId == 6) {
      setShowTeamName("BENGALURU BRAVEHEARTS");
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

  // console.log(currentTable);
  // console.log(currentCoaches);

  const handleUpdateCoach = async (val, id, e) => {
    // if check compulsory ......currentTeamId == selectedTeamID... this is one validation .......
    if (currentTeamId == currentselectedTeamId) {
      if (userCoachName == " " && currentTeamName !== " ") {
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

        // setSelectedCoach(val.CoachID);
        // console.log("this is the val.....", val);
        // setSelectedCoachIds((prev) => {
        //   if (!prev.includes(val.CoachID)) {
        //     const newIds = [...prev, val.CoachID];
        //     console.log("Updated selectedTeamIds:", newIds);
        //     return newIds;
        //   }
        //   return prev;
        // });

        // dispatch(setCurrentCoachNameRedux(val.CoachName));
        // const apiUrl = `https://staging.cricket-21.com/cricketapi/api/luckyDraw/UpdateLuckyDrawCoach?id=1&TeamID=${currentselectedTeamId}&CoachID=${val.CoachID}&order=${val.BallId}&CoachName=${val.CoachName}&CoachUrl=${val.CoachUrl}&isActive=0&isCurrent=1&type=json`;
        const apiUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/UpdatePickOrder?ID=1&TeamID=${currentselectedTeamId}&PickOrderID=${val.PickOrderID}&order=${val.BallId}&ballUrl=${val.ballUrl}&isActive=0&isCurrent=1&type=json`;
        try {
          const response = await axios.get(apiUrl);
          console.log(response.data);
        } catch (error) {
          console.error("API Error:", error);
        }
      } else {
        alert("The Pick Order has already been selected");
      }
    }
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
            width="20%"
            style={{ zIndex: 10 }}
            className="mb-4"
            src={require("./assets/pick order.png")}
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
              {coaches[5]?.isActive && (
                <img
                  onClick={(e) => handleUpdateCoach(coaches[5], 5, e)}
                  src={coaches.length >= 6 ? coaches[5].ballUrl : ""}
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
              {coaches[4]?.isActive && (
                <img
                  onClick={(e) => handleUpdateCoach(coaches[4], 4, e)}
                  src={coaches.length >= 5 ? coaches[4].ballUrl : ""}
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
              {coaches[3]?.isActive && (
                <img
                  onClick={(e) => handleUpdateCoach(coaches[3], 3, e)}
                  src={coaches.length >= 4 ? coaches[3].ballUrl : ""}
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
              {coaches[2]?.isActive && (
                <img
                  onClick={(e) => handleUpdateCoach(coaches[2], 2, e)}
                  src={coaches.length >= 3 ? coaches[2].ballUrl : ""}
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
              {coaches[1]?.isActive && (
                <img
                  onClick={(e) => handleUpdateCoach(coaches[1], 1, e)}
                  src={coaches.length >= 2 ? coaches[1].ballUrl : ""}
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
              {coaches[0]?.isActive && (
                <img
                  onClick={(e) => handleUpdateCoach(coaches[0], 0, e)}
                  src={coaches.length >= 1 ? coaches[0].ballUrl : ""}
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
              width="30%"
              src={require("../src/assets/pick order w.png")}
              style={{ zIndex: 10 }}
              alt=""
            />
          </div>
          <div className="coach-grid" style={{ marginTop: "10px" }}>
            {/* Coach Cards */}
            {currentTable.map((val, index) => (
              <PickOrderCard key={index} val={val} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PickOrderClient;
