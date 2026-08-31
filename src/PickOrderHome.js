import React from "react";
import "./New.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setCurrentTeam,
  setStart,
  setOne,
  setTwo,
  setThree,
  setFour,
  setFive,
  setSix,
  setTopBallPositions,
  updateBallPosition,
} from "./Redux/slices/teamsSlice";
import { setCurrentTable } from "./Redux/slices/tableslice";
import axios from "axios";
// import { Modal } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { useNavigate } from "react-router-dom";
import { checkSession } from "./scripts/loginServices";
import PickOrderCard from "./components/PickOrderCard";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

// Register the Flip plugin
gsap.registerPlugin(Flip);

const PickOrderHome = () => {
  const teams = useSelector((state) => state.teamsArr.TeamsArr);
  const start = useSelector((state) => state.teamsArr.start);
  const IsAdmin = useSelector((state) => state.user.isAdmin);

  console.log("this is the value here in is admin", IsAdmin);

  const topBallPositions = useSelector(
    (state) => state.teamsArr.TopBallPositions
  );


  console.log("this is the top ball positions",topBallPositions)

  const ballContainerRef = useRef(null);

  const currentTableRedux = useSelector((state) => state.tableArr.TableArr);
  const dispatch = useDispatch();

  const [currentcoachID, setCurrentCoachID] = useState(0);

  const [show, setShow] = useState(false);
  const [bgImage, setBgImage] = useState(" ");

  const [tmname, setTmName] = useState(" ");

  const [shownext, SetShowNext] = useState(true);

  const [modal, setModal] = useState(false);

  const selectedteamidarr = [];
  const [selectedTeamIds, setSelectedTeamIds] = useState([]);

  const one = useSelector((state) => state.teamsArr.one);
  const two = useSelector((state) => state.teamsArr.two);
  const three = useSelector((state) => state.teamsArr.three);
  const four = useSelector((state) => state.teamsArr.four);
  const five = useSelector((state) => state.teamsArr.five);
  const six = useSelector((state) => state.teamsArr.six);

  const images = [
    { url: require("../src/assets/coaches/1.jpg") },
    { url: require("../src/assets/coaches/2.jpg") },
    { url: require("../src/assets/coaches/3.jpg") },
    { url: require("../src/assets/coaches/4.jpg") },
    { url: require("../src/assets/coaches/5.jpg") },
    { url: require("../src/assets/coaches/6.jpg") },
  ];

  const ballpositionclone = {
    1: { top: 10, left: 39 },
    2: { top: 20, left: 130 },
    3: { top: 24, left: 216 },
    4: { top: 120, left: 210 }, 
    5: { top: 117, left: 121 },
    6: { top: 120, left: 40 },
  }

  const navigate = useNavigate();


  useEffect(() => {
    setInterval(async () => {
      await handleTeamData();
      await handleTableData();
      await handlechecksession();
    }, 1500);
    // dispatch(setTopBallPositions(ballpositionclone));
    // for checking login
    // const res = checkSession();

    // console.log("this is the response from check session", res);
    const handlechecksession = async () => {
      const res = await checkSession(7);

      console.log("this is the response from the user id", res);

      if (!res) {
        navigate("/", { replace: true });
      }
    };

    const handleTeamData = async () => {
      const teamsUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetFranchiseTeam?ID=1&type=json`;
      try {
        let response = await axios.get(teamsUrl);
        console.log("this is for team ==>", response.data.Data);
        let arr = response.data.Data;
        // let nwarr = arr.filter((val) => val.isActive != false);
        // console.log("this is new array", arr);
        dispatch(setCurrentTeam(arr));
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    const handleTableData = async () => {
      const TableUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetPickOrderData?ID=1&type=json`;
      try {
        let response = await axios.get(TableUrl);
        let cuurrcoacharr = response.data.CurrentPickOrder;
        let cuurrteamarr = response.data.CurrentTeam;

        if (
          response.data.CurrentTeam.length > 0 &&
          response.data.CurrentTeam[0].TeamName
        ) {
          setTmName(cuurrteamarr[0].TeamName);
        }
        // debugger;
        if (
          response.data.CurrentPickOrder.length > 0 &&
          response.data.CurrentPickOrder[0].CoachID
        ) {
          setCurrentCoachID(cuurrcoacharr[0].CoachID);
        }
        // console.log("this is the current coach id", cuurrcoacharr.CoachID);
        let arr = response.data.CurrentPickOrder;
        SetShowNext(arr.length == 1 ? true : false);
        dispatch(setCurrentTable(response.data.RightSideData));
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    // handleTeamData();
    // handleTableData();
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
    // handleTeamData();
    // handleTableData();

    //  dispatch(setTopBallPositions(ballpositionclone))
  
  }, []);

  const handleNext = (id) => {
    //handle according to currentcoach if the coach not selected dont show.............
    console.log(id);
    if (id == 1) {
      dispatch(setStart(false));
    } else {
      if (!shownext) {
        // Alert("Coach not yet selected");
        if (tmname == " ") {
          alert("Team not yet selected");
        } else {
          alert("Pick Order not yet selected");
        }
      } else {
        setTmName(" ");
        // setShow(true);
      }
    }
  };

  // real functions

  const handleUpdateTeam = async (val, id) => {
    console.log("called here");
    console.log("this is the val in the handle update team", val);
    if (start) {
      alert("Please start the Pick Order to select a ball");
    } else {
      if (tmname == " ") {
         
        // if (id >= 0 && id <= 2) {
        //   const targetPositions = {
        //     1: { top: 120, left: 40 },  // ball-6 position
        //     2: { top: 117, left: 121 }, // ball-5 position
        //     3: { top: 120, left: 210 }, // ball-4 position
        //   };
    
        //   dispatch(
        //     updateBallPosition({
        //       id: id + 1,
        //       newPosition: targetPositions[id + 1],
        //     })
        //   );
        // }

        if (tmname == " ") {
          // Determine target top ball based on original mapping (1-3)
          const targetId = id + 1; // id is 0-2 for bottom balls 6-4
          const targetPositions = {
            1: { top: 120, left: 40 },  // Target for ball-1 (mapped to bottom ball-6)
            2: { top: 117, left: 121 }, // Target for ball-2 (mapped to bottom ball-5)
            3: { top: 120, left: 210 }, // Target for ball-3 (mapped to bottom ball-4)
          };
    
          dispatch(
            updateBallPosition({
              id: targetId,
              newPosition: targetPositions[targetId],
            })
          );
        }
    
        if (id == 0) {
          dispatch(setOne(false));
        } else if (id == 1) {
          dispatch(setTwo(false));
        } else if (id == 2) {
          dispatch(setThree(false));
        } else if (id == 3) {
          dispatch(setFour(false));
        } else if (id == 4) {
          dispatch(setFive(false));
        } else if (id == 5) {
          dispatch(setSix(false));
        }
        setTmName(val.TeamName);
        setSelectedTeamIds((prev) => {
          if (!prev.includes(val.TeamID)) {
            const newIds = [...prev, val.TeamID];
            console.log("Updated selectedTeamIds:", newIds);
            return newIds;
          }
          return prev;
        });
        // console.log(val);
        const apiUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/UpdateFranchiseTeam?ID=1&TeamID=${val.TeamID}&order=${val.BallId}&TeamName=${val.TeamName}&TeamUrl=${val.TeamUrl}&isActive=0&isCurrent=1&type=json`;
        try {
          const response = await axios.get(apiUrl);
          console.log(response.data);
        } catch (error) {
          console.error("API Error:", error);
        }
      } else {
        alert("The team has already been selected");
      }
      // shuffleBalls(true);
    }
  };

  // console.log(selectedTeamIds);

  const handleShuffle = async () => {

    // debugger;
    const text = "Are you sure you want to shuffle?"; // Define text here
    // shuffleBalls(true);
    if (window.confirm(text) == true) {
      setTmName(" ");
      // setTopBallPositions(ballpositionclone);
      dispatch(setTopBallPositions(ballpositionclone));
      // clearing the text ......
      dispatch(setOne(true));
      dispatch(setTwo(true));
      dispatch(setThree(true));
      dispatch(setFour(true));
      dispatch(setFive(true));
      dispatch(setSix(true));
      setTmName(" ");
      const apiUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/ShufflePickOrder?ID=1&type=json`;
      try {
        const response = await axios.get(apiUrl);
        setTmName(" ");
        console.log(response.data);
      } catch (error) {
        console.error("API Error:", error);
        setTmName(" ");
      }
      setTmName(" ");
      dispatch(setStart(true));
      if(teams.length == 6){
        shuffleBalls()
      }
    } else {
      setTmName(" ");
      if(teams.length == 6){
        shuffleBalls()
      }
    }
  }; 


  const container = ballContainerRef.current;
  const balls = gsap.utils.toArray(".rugby-ball:not(.bowl-front)");

  let originalOrder = [...balls]; // save original ball DOM order

  let numberOfShuffles = 4;
  let currentShuffle = 0;

  function shuffleBalls() {
    // Expand container + hide scroll
    // gsap.set('.ball-container', { overflowX: "hidden" });
    // gsap.to('.ball-container', { width: 400, height: 195, duration: 0.3 });
  
    if (currentShuffle === numberOfShuffles) {
      currentShuffle = 0;
  
      const state = Flip.getState(balls);
  
      // Restore original DOM order
      originalOrder.forEach(ball => container.appendChild(ball));
  
      Flip.from(state, {
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => {
          // AFTER animation, set balls to absolute
          balls.forEach(ball => {
            ball.style.position = "absolute";
          });
          resetBallPositions(); // restore top/left
        },
      });
  
      return;
    }
  
    currentShuffle++;
  
    // Set balls to relative before shuffle
    balls.forEach(ball => {
      ball.style.position = "relative";
      ball.style.top = "auto";
      ball.style.left = "auto";
      ball.style.transform = "none";
    });
  
    const state = Flip.getState(balls);
  
    // Shuffle the DOM order
    for (let i = balls.length; i >= 0; i--) {
      container.appendChild(container.children[Math.random() * i | 0]);
    }
  
    // Animate shuffle
    Flip.from(state, {
      duration: 0.4,
      ease: "power1.inOut",
      absolute: true,
      delay: 0.2,
      onComplete: shuffleBalls,
    });
  }
  
  function resetBallPositions() {
    // After returning to original DOM order
    balls.forEach((ball, index) => {
      const ballIndex = index + 1;
      const originalTop = topBallPositions[ballIndex]?.top || 0;
      const originalLeft = topBallPositions[ballIndex]?.left || 0;
  
      gsap.to(ball, {
        duration: 1,
        top: originalTop,
        left: originalLeft,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        ease: "power3.out",
      });
    });
  
    // Shrink container + bring back auto scroll
    gsap.to('.ball-container', {
      width: 300,
      height: 220,
      duration: 0.3,
      onComplete: () => {
        // gsap.set('.ball-container', { overflowX: "auto" });
      }
    });
  }
  
  

  
  
  // console.log("this is teams array", teams);

  // console.log("Rendering with selectedTeamIds:", selectedTeamIds);


  return (
    <div className="container-fluid p-0">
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
            src={require("../src/assets/Images/team1.png")}
            alt=""
          />

          {/* for team balls */}
          {/* for team balls */}
          <div className="ball-container" ref={ballContainerRef}>
            {/* Top Row Balls */}
            <div
              className="rugby-ball ball-1"
              style={{
                width: 97,
                height: 121,
                top: topBallPositions?.[1]?.top || 0,
                left: topBallPositions?.[1]?.left || 0,
                zIndex: topBallPositions?.[1]?.top === 120 ? 11 : 10, // Increase z-index when moved
                transition: "all 1s ease-in-out", // Add transition
                zIndex: 8,
              }}
            >
              {teams.length > 5 && (
                <img
                  onClick={() => handleUpdateTeam(teams[5], 5)}
                  src={teams.length >= 6 ? teams[5].TeamUrl : ""}
                  alt="Rugby ball"
                  className={six ? "ball_click" : "d-none"}
                  style={{ cursor: start ? "not-allowed" : "pointer" }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-2"
              style={{
                width: 95,
                height: 111,
                top: topBallPositions?.[2]?.top || 0,
                left: topBallPositions?.[2]?.left || 0,
                zIndex: topBallPositions?.[2]?.top === 117 ? 11 : 10,
                transition: "all 1s ease-in-out",
                zIndex: 8,
              }}
            >
              {teams.length > 4 && (
                <img
                  onClick={() => handleUpdateTeam(teams[4], 4)}
                  src={teams.length >= 5 ? teams[4].TeamUrl : ""}
                  alt="Rugby ball"
                  className={five ? "ball_click" : "d-none"}
                  style={{ cursor: start ? "not-allowed" : "pointer" }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-3"
              style={{
                width: 98,
                height: 117,
                top: topBallPositions?.[3]?.top || 0,
                left: topBallPositions?.[3]?.left || 0,
                zIndex: topBallPositions?.[3]?.top === 120 ? 11 : 10,
                transition: "all 1s ease-in-out",
                zIndex: 8,
              }}
            >
              {teams.length > 3 && (
                <img
                  onClick={() => handleUpdateTeam(teams[3], 3)}
                  src={teams.length >= 4 ? teams[3].TeamUrl : ""}
                  alt="Rugby ball"
                  className={four ? "ball_click" : "d-none"}
                  style={{ cursor: start ? "not-allowed" : "pointer" }}
                />
              )}
            </div>

            {/* Bottom Row Balls */}
            <div
              className="rugby-ball ball-4"
              style={{
                width: 97,
                height: 111,
                top: topBallPositions?.[4]?.top || 0,
                left: topBallPositions?.[4]?.left || 0,
                zIndex: 8,
                display: topBallPositions?.[3]?.top === 120 ? "none" : "block", // Hide when replaced
              }}
            >
              {teams.length > 2 && (
                <img
                  onClick={() => handleUpdateTeam(teams[2], 2)}
                  src={teams.length >= 3 ? teams[2].TeamUrl : ""}
                  alt="Rugby ball"
                  className={three ? "ball_click" : "d-none"}
                  style={{ cursor: start ? "not-allowed" : "pointer" }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-5"
              style={{
                width: 99,
                height: 116,
                top: topBallPositions?.[5]?.top || 0,
                left: topBallPositions?.[5]?.left || 0,
                zIndex: 8,
                display: topBallPositions?.[2]?.top === 117 ? "none" : "block",
              }}
            >
              {teams.length > 1 && (
                <img
                  onClick={() => handleUpdateTeam(teams[1], 1)}
                  src={teams.length >= 2 ? teams[1].TeamUrl : ""}
                  alt="Rugby ball"
                  className={two ? "ball_click" : "d-none"}
                  style={{ cursor: start ? "not-allowed" : "pointer" }}
                />
              )}
            </div>
            <div
              className="rugby-ball ball-6"
              style={{
                width: 95,
                height: 110,
                top: topBallPositions?.[6]?.top || 0,
                left: topBallPositions?.[6]?.left || 0,
                zIndex: 8,
                display: topBallPositions?.[1]?.top === 120 ? "none" : "block",
              }}
            >
              {teams.length > 0 && (
                <img
                  onClick={() => handleUpdateTeam(teams[0], 0)}
                  src={teams.length >= 1 ? teams[0].TeamUrl : ""}
                  alt="Rugby ball"
                  className={one ? "ball_click" : "d-none"}
                  style={{ cursor: start ? "not-allowed" : "pointer" }}
                />
              )}
            </div>

            {/* Bowl Image */}
            <div
              className="rugby-ball bowl-front"
              style={{ width: 400, height: 195, top: 49, left: -35,
               }}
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
          >
            <div>
              {tmname != " " && (
                <h6 className="select_team">
                  <span className="select_team" style={{ color: "black" }}>
                    Team Selected :{` `}
                  </span>{" "}
                  {tmname}
                </h6>
              )}
            </div>
            <button
              className="next-button mb-2"
              onClick={() => handleNext(start ? 1 : 0)}
            >
              {start ? "START" : "NEXT"}
            </button>
            <button className="shuffle-button" onClick={() => handleShuffle()}>
              SHUFFLE
            </button>
          </div>
        </div>
        {/* Right Panel */}
        <div className="col-12 col-md-4 right-panel">
          <div
            className="mt-3 mb-1 d-flex justify-content-center"
            style={{ marginTop: "4rem !important" }}
          >
            <img
              width="30%"
              src={require("../src/assets/pick order w.png")}
              style={{ zIndex: 10 }}
              alt=""
            />
          </div>
          <div className="coach-grid" style={{ marginTop: "10px" }}>
            {/* Coach Cards */}
            {currentTableRedux.map((val, index) => (
              <PickOrderCard key={index} val={val} />
            ))}
          </div>
          <div
            className="LastColumn"
            style={{ display: "flex", flexDirection: "row" }}
          >
            <button
              className="sum"
              data-bs-toggle="modal"
              data-bs-target="#coachModal"
            >
              SUMMARY
            </button>
            {/* <button
              className="sum"
              data-bs-toggle="modal"
              data-bs-target="#imageGalleryModal"
            >
              COACHES
            </button> */}
          </div>
        </div>
      </div>

      {/* this is for modal */}

      {show && (
        <div
          className={`modal fade ${show ? "show" : ""}`}
          tabIndex="-1"
          role="dialog"
          style={{
            display: show ? "block" : "none",
            transition: "opacity 0.3s ease-in-out",
            overflow: "hidden",
          }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            style={{
              width: "90vw",
              height: "90vh",
              maxWidth: "none",
              maxHeight: "none",
            }}
          >
            <div
              className="modal-content border-0"
              style={{
                height: "100%",
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <div
                className="modal-body p-0 position-relative"
                style={{ height: "100%" }}
              >
                {/* Close Button */}
                <button
                  type="button"
                  className="btn-close position-absolute"
                  style={{
                    top: "10px",
                    right: "10px",
                    backgroundColor: "#fff",
                    borderRadius: "50%",
                    padding: "10px",
                    opacity: 1,
                    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                  }}
                  aria-label="Close"
                  onClick={() => setShow(false)}
                ></button>

                {/* Background Image */}
                <img
                  src={bgImage}
                  alt="Modal Background"
                  className="img-fluid w-100"
                  style={{
                    objectFit: "cover",
                    borderRadius: "12px",
                    height: "100%",
                  }}
                />

                {/* Centered Content */}
                <div className="text-white text-center position-absolute top-50 start-50 translate-middle">
                  {/* Add any text or content inside */}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {show && (
        <div
          className={`modal-backdrop fade ${show ? "show" : ""}`}
          style={{ transition: "opacity 0.3s ease-in-out" }}
          onClick={() => setShow(false)}
        ></div>
      )}

      {/* this is the modal for alert  */}
      {modal && (
        <div
          class="modal fade"
          id="exampleModal"
          tabindex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h1 class="modal-title fs-5" id="exampleModalLabel">
                  Modal title
                </h1>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div class="modal-body">...</div>
              <div class="modal-footer">
                <button
                  type="button"
                  class="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="button" class="btn btn-primary">
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        style={{ backgroundColor: "#000000b8" }}
        className="modal fade"
        id="imageGalleryModal"
        tabIndex="-1"
        aria-labelledby="modalLabel"
        aria-hidden="true"
      >
        <div
          className="modal-dialog modal-dialog-centered"
          style={{ maxWidth: "90vw", margin: "0 auto" }}
        >
          <div
            className="modal-content"
            style={{ backgroundColor: "transparent", border: "none" }}
          >
            <div className="modal-header" style={{ border: "none" }}>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                style={{
                  filter: "invert(1)",
                  position: "absolute",
                  right: "15px",
                  top: "15px",
                  zIndex: 999,
                }}
              ></button>
            </div>
            <div className="modal-body" style={{ padding: 0 }}>
              {/* Swiper Component */}
              <Swiper
                style={{
                  width: "90vw",
                  height: "90vh",
                  "--swiper-navigation-color": "#fff",
                }}
                spaceBetween={10}
                slidesPerView={1}
                navigation={true}
                modules={[Navigation]}
              >
                {images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={image.url}
                      alt={`Slide ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        borderRadius: "10px",
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      {/* Coach Modal */}
      {/* Coach Grid Modal */}
      <div
        style={{
          backgroundSize: "cover",
          backgroundColor: "#000000cc",
          backgroundPosition: "center",
          width: "100vw", // More responsive width
          // Maximum width for large screens
          height: "100vh", // Auto height for content
          minHeight: "80vh", // Minimum height for visibility
          margin: "auto", // Centering horizontally
          borderRadius: "15px",
          alignItems: "center",
          justifyContent: "center",
          position: "fixed", // Changed to fixed positioning
          top: "50%", // Centering vertically
          left: "50%", // Centering horizontally
          transform: "translate(-50%, -50%)", // Perfect center alignment
          overflow: "auto", // Add scroll for overflow content
          display: "flex!important",
        }}
        className="modal fade"
        id="coachModal"
        tabIndex="-1"
        aria-labelledby="coachModalLabel"
        aria-hidden="true"
      >
        <div
          className="modal-dialog modal-lg modal-dialog-centered"
          style={{ margin: 0, maxWidth: "100%" }}
        >
          <div
            className="modal-content"
            style={{
              backgroundColor: "transparent",
              padding: "20px",
            }}
          >
            {/* Floating Close Button */}
            <button
              type="button"
              className="btn"
              data-bs-dismiss="modal"
              style={{
                position: "absolute",
                right: "15px",
                top: "15px",
                zIndex: 1,
                padding: "5px",
              }}
            >
              <img
                src={require("../src/assets/close.png")}
                alt="close"
                style={{ width: "27px", height: "26px" }}
              />
            </button>

            <div className="modal-body">
              <div className="container">
                <div className="row row-cols-1 row-cols-md-3 g-4">
                  {" "}
                  {/* Stack 1 column on mobile */}
                  {currentTableRedux.map((val, index) => (
                    <div key={index} className="col">
                      <div className="coach-card text-center">
                        <div className="coach-team">
                          {/* {val.TeamName ? val.TeamName.toUpperCase() : ""} */}
                        </div>
                        <div
                          className="coach-img"
                          style={{ position: "relative" }}
                        >
                          <img
                            src={require("./assets/empty.png")}
                            alt="Coach"
                            style={{
                              opacity: val.TeamId != null ? 1 : 0.3,
                              width: "100%",
                              height: "auto",
                              maxWidth: "200px", // Limit image size
                            }}
                          />
                          {val.TeamName && (
                            <img
                              className="show"
                              style={{
                                position: "absolute",
                              }}
                              src={
                                val.TeamStamp != null
                                  ? val.TeamStamp
                                  : require("./assets/empty.png")
                              }
                              alt="team stamp"
                              // Make stamp responsive
                            />
                          )}
                        </div>
                        <div className="coach-name">
                          {" "}
                          FRANCHISE {val.pickorderid}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ); // the modal for alert
};

export default PickOrderHome;
