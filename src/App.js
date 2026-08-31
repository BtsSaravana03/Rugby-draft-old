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
import bgImage1 from "./assets/coaches/1.jpg";
import bgImage2 from "./assets/coaches/2.jpg";
import bgImage3 from "./assets/coaches/3.jpg";
import bgImage4 from "./assets/coaches/4.jpg";
import bgImage5 from "./assets/coaches/5.jpg";
import bgImage6 from "./assets/coaches/6.jpg";
import CoachCard from "./components/CoachCard";

// // Set App Element for Accessibility
// Modal.setAppElement("#root");

const App = () => {
  const teams = useSelector((state) => state.teamsArr.TeamsArr);
  const coaches = useSelector((state) => state.coachArr.CoachArr);
  const start = useSelector((state) => state.teamsArr.start);
  const currteamUrlredux = useSelector(
    (state) => state.teamsArr.CurrentTeamUrl
  );
  const coachenameredux = useSelector(
    (state) => state.coachArr.CurrentCoachName
  );

  const ballContainerRef = useRef(null);
  const coacheurlredux = useSelector((state) => state.coachArr.CurrentCoachUrl);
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

  const [topBallPositions, setTopBallPositions] = useState({
    1: { top: 10, left: 39 },
    2: { top: 20, left: 130 },
    3: { top: 24, left: 216 },
  });

  // const testing = https://staging.cricket-21.com/cricketapi/
  // const production = https://staging.cricket-21.com/cricketapi/

  useEffect(() => {
    setInterval(async () => {
      await handleTeamData();
      await handleTableData();
    }, 1500);
    const handleTeamData = async () => {
      const teamsUrl = `https://staging.cricket-21.com/cricketapi/api/LuckyDraw/GetLuckyDrawTeam?ID=1&type=json`;
      try {
        let response = await axios.get(teamsUrl);
        // console.log("this is for team ==>", response.data.Data);
        let arr = response.data.Data;
        // let nwarr = arr.filter((val) => val.isActive != false);
        console.log("this is new array", arr);
        dispatch(setCurrentTeam(arr));
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    const handleTableData = async () => {
      const TableUrl = `https://staging.cricket-21.com/cricketapi/api/luckyDraw/GetLuckyDrawData?id=1&type=json`;
      try {
        let response = await axios.get(TableUrl);
        // console.log("this is for table == >", response.data.RightSideData);
        // console.log(
        //   "this is for current coach ==>",
        //   response.data.CurrentCoach
        // );

        let cuurrcoacharr = response.data.CurrentCoach;
        let cuurrteamarr = response.data.CurrentTeam;

        if (
          response.data.CurrentTeam.length > 0 &&
          response.data.CurrentTeam[0].TeamName
        ) {
          setTmName(cuurrteamarr[0].TeamName);
        }
        // debugger;
        if (
          response.data.CurrentCoach.length > 0 &&
          response.data.CurrentCoach[0].CoachID
        ) {
          setCurrentCoachID(cuurrcoacharr[0].CoachID);
        }
        // console.log("this is the current coach id", cuurrcoacharr.CoachID);
        let arr = response.data.CurrentCoach;
        SetShowNext(arr.length == 1 ? true : false);
        dispatch(setCurrentTable(response.data.RightSideData));
      } catch (error) {
        console.error("API Error:", error);
      }
    };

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
  }, []);

  const handleNext = (id) => {
    // handle according to currentcoach if the coach not selected dont show.............
    console.log(id);

    if (id == 1) {
      dispatch(setStart(false));
    } else {
      if (currentcoachID == 1) {
        setBgImage(bgImage1);
      } else if (currentcoachID == 2) {
        setBgImage(bgImage2);
      } else if (currentcoachID == 3) {
        setBgImage(bgImage3);
      } else if (currentcoachID == 4) {
        setBgImage(bgImage4);
      } else if (currentcoachID == 5) {
        setBgImage(bgImage5);
      } else if (currentcoachID == 6) {
        setBgImage(bgImage6);
      }

      if (!shownext) {
        // Alert("Coach not yet selected");
        if (tmname == " ") {
          alert("Team not yet selected");
        } else {
          alert("Coach not yet selected");
        }
      } else {
        setTmName(" ");
        setShow(true);
      }
    }
  };

  // real functions

  const handleUpdateTeam = async (val, id) => {
    console.log(val);

    if (start) {
      alert("Please start the draw to select a ball");
    } else {
      if (tmname == " ") {
        // just adjust the z-index of the bowl it will work fine ............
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
        const apiUrl = `https://staging.cricket-21.com/cricketapi/api/luckyDraw/UpdateLuckyDrawTeam?id=1&TeamID=${val.TeamID}&order=${val.BallId}&TeamName=${val.TeamName}&TeamUrl=${val.TeamUrl}&isActive=0&isCurrent=1&type=json`;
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

  console.log(selectedTeamIds);

  const handleShuffle = async () => {
    debugger;
    const text = "Are you sure you want to shuffle?"; // Define text here
    // shuffleBalls(true);
    if (window.confirm(text) == true) {
      setTmName(" ");
      // clearing the text ......
      dispatch(setOne(true));
      dispatch(setTwo(true));
      dispatch(setThree(true));
      dispatch(setFour(true));
      dispatch(setFive(true));
      dispatch(setSix(true));
      setTmName(" ");
      const apiUrl = `https://staging.cricket-21.com/cricketapi/api/luckyDraw/Shuffle?id=1&type=json`;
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
    } else {
      setTmName(" ");
    }

    window.location.reload();

    // shuffleBalls(true);
  };

  // const shuffleBalls = (animate) => {
  //   if (!ballContainerRef.current) return;

  //   const balls = ballContainerRef.current.querySelectorAll(
  //     ".rugby-ball:not(.bowl-front)"
  //   );

  //   // Store the original positions of each ball
  //   const originalPositions = Array.from(balls).map((ball) => ({
  //     top: ball.style.top,
  //     left: ball.style.left,
  //   }));

  //   // Shuffle positions
  //   const newPositions = [...originalPositions];
  //   shuffleArray(newPositions);

  //   if (animate) {
  //     ballContainerRef.current.classList.add("animating");

  //     balls.forEach((ball) => {
  //       ball.style.transition = "all 0s";
  //       ball.style.zIndex = "20";
  //     });

  //     balls.forEach((ball, index) => {
  //       const randomHeight = -Math.random() * 10;
  //       const randomRotation = 180 + Math.random() * 180;
  //       const delay = index * 120;

  //       setTimeout(() => {
  //         ball.style.transition =
  //           "transform 0.6s cubic-bezier(0.2, 0.8, 0.3, 1.2)";
  //         ball.style.transform = `translateY(${randomHeight}px) rotate(${randomRotation}deg) scale(1.1)`;
  //       }, delay);

  //       setTimeout(() => {
  //         ball.style.transition = "left 0.5s ease-out, top 0.5s ease-out";
  //         ball.style.left = newPositions[index].left;
  //         ball.style.top = `calc(${newPositions[index].top} - 50px)`;
  //       }, delay + 600);

  //       setTimeout(() => {
  //         ball.style.transition =
  //           "transform 0.5s cubic-bezier(0.2, 0.8, 0.3, 1.2), top 0.5s cubic-bezier(0.2, 0.8, 0.3, 1.2)";
  //         ball.style.transform = "translateY(0) rotate(360deg) scale(1)";

  //         // **Ensure balls return to their original positions**
  //         ball.style.top = originalPositions[index].top;
  //         ball.style.left = originalPositions[index].left;
  //       }, delay + 1100);

  //       setTimeout(() => {
  //         ball.style.transition = "";
  //         ball.style.zIndex = "10";
  //       }, delay + 1700);
  //     });

  //     setTimeout(() => {
  //       ballContainerRef.current.classList.remove("animating");
  //     }, balls.length * 120 + 1700);
  //   } else {
  //     // If no animation, directly reset to original positions
  //     balls.forEach((ball, index) => {
  //       ball.style.top = originalPositions[index].top;
  //       ball.style.left = originalPositions[index].left;
  //     });
  //   }
  // };

  // const shuffleArray = (array) => {
  //   for (let i = array.length - 1; i > 0; i--) {
  //     const j = Math.floor(Math.random() * (i + 1));
  //     [array[i], array[j]] = [array[j], array[i]];
  //   }
  //   return array;
  // };

  console.log("this is teams array", teams);

  console.log("Rendering with selectedTeamIds:", selectedTeamIds);

  const shuffleBalls = (animate) => {
    if (!ballContainerRef.current || !animate) return;

    const balls = ballContainerRef.current.querySelectorAll(
      ".rugby-ball:not(.bowl-front)"
    );
    ballContainerRef.current.classList.add("animating");

    // Store original positions and styles
    const originalStyles = Array.from(balls).map((ball) => ({
      transform: ball.style.transform,
      zIndex: ball.style.zIndex,
      position: ball.style.position,
    }));

    // Animation parameters
    const ANIMATION_DURATION = 2000;
    const JUMP_HEIGHT = 150;
    const SPIN_ROTATIONS = 4;

    balls.forEach((ball, index) => {
      // Random delay for staggered effect
      const delay = index * 150;

      // Random movement parameters
      const horizontalSpread = (Math.random() - 0.5) * 300;
      const rotation = SPIN_ROTATIONS * 360 * (Math.random() > 0.5 ? 1 : -1);
      const scale = 0.8 + Math.random() * 0.4;

      // Apply jumping animation
      ball.style.transition = "none";
      ball.style.zIndex = 9999;
      ball.style.transform = `
        translate(${horizontalSpread}px, -${JUMP_HEIGHT}px)
        rotate(${rotation}deg)
        scale(${scale})
      `;
      ball.style.opacity = "0.9";

      // Animate back to original position
      requestAnimationFrame(() => {
        ball.style.transition = `
          transform ${ANIMATION_DURATION}ms cubic-bezier(0.25, 0.46, 0.45, 0.94),
          opacity ${ANIMATION_DURATION}ms ease-out
        `;
        ball.style.transform = originalStyles[index].transform;
        ball.style.opacity = "1";
      });

      // Cleanup after animation
      setTimeout(() => {
        ball.style.zIndex = originalStyles[index].zIndex;
        ball.style.transition = "";
      }, delay + ANIMATION_DURATION);
    });

    // Final cleanup
    setTimeout(() => {
      ballContainerRef.current.classList.remove("animating");
    }, balls.length * 150 + ANIMATION_DURATION);
  };

  // console.log("this is the current coach id ", currentcoachID);

  // console.log("this is show next======>", shownext);

  // console.log("this is the teams", teams);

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
                top: topBallPositions[1].top,
                left: topBallPositions[1].left,
                zIndex: topBallPositions[1].top === 120 ? 11 : 10, // Increase z-index when moved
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
                top: topBallPositions[2].top,
                left: topBallPositions[2].left,
                zIndex: topBallPositions[2].top === 117 ? 11 : 10,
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
                top: topBallPositions[3].top,
                left: topBallPositions[3].left,
                zIndex: topBallPositions[3].top === 120 ? 11 : 10,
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
                top: 120,
                left: 210,
                zIndex: 8,
                display: topBallPositions[3].top === 120 ? "none" : "block", // Hide when replaced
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
                top: 117,
                left: 121,
                zIndex: 8,
                display: topBallPositions[2].top === 117 ? "none" : "block",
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
                top: 120,
                left: 40,
                zIndex: 8,
                display: topBallPositions[1].top === 120 ? "none" : "block",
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
              width="20%"
              src={require("../src/assets/Images/coach2.png")}
              style={{ zIndex: 10 }}
              alt=""
            />
          </div>
          <div className="coach-grid" style={{ marginTop: "10px" }}>
            {/* Coach Cards */}
            {currentTableRedux.map((val, index) => (
              <CoachCard key={index} val={val} />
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
            <button
              className="sum"
              data-bs-toggle="modal"
              data-bs-target="#imageGalleryModal"
            >
              COACHES
            </button>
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

      {/* bootstrap modal */}
      {/* <Modal modalIsOpen={show} onHide={() => setModalIsOpen(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Image Gallery</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Swiper spaceBetween={50} slidesPerView={1}>
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <img
                  src={image.url}
                  alt={`Slide ${index + 1}`}
                  style={{ width: "100%" }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Modal.Body>
      </Modal> */}

      {/* Bootstrap Modal */}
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
                            src={val.CoachUrl}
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
                                bottom: 0,
                                width: "unset",
                                height: "unset",
                              }}
                              src={val.TeamStamp != null ? val.TeamStamp : " "}
                              alt="team stamp"
                              // Make stamp responsive
                            />
                          )}
                        </div>
                        <div className="coach-name">
                          {val.CoachName ? val.CoachName.toUpperCase() : ""}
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

    // the modal for alert
  );
};

export default App;
