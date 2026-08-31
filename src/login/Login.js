import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./login.module.css";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { api } from "../variables";
import { getSession, setSession } from "../scripts/loginServices";
import { setUserIDAction, setIsAdminAction } from "../Redux/slices/userSlice";
import { useDispatch } from "react-redux";
const Login = () => {
  const [username, setUserName] = useState("");
  const [password, setPassWord] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogin = (event) => {
    event.preventDefault();
    console.log(username, password);
    let session = getSession();
    if (!session) {
      session = uuidv4();
    }
    axios
      .get(
        api +
          `UserSignIn?UserName=${username}&Password=${password}&SessionID=${session}`
      )
      .then((resp) => {
        console.log(
          `UserSignIn?UserName=${username}&Password=${password}&SessionID=${session}`
        );
        let response = resp.data;
        if (response.status) {
          dispatchAndRedirect(response.userid, response.isadmin, session);
        } else {
          if (response.message === "Session Already Exist") {
            if (
              window.confirm(
                "A session is already active. Would you like to terminate the existing session and start a new one?"
              )
            ) {
              axios
                .get(
                  api +
                    `UpdateSession?UserName=${username}&Password=${password}&SessionID=${session}`
                )
                .then((res) => {
                  if (res.data.status) {
                    dispatchAndRedirect(
                      res.data.userid,
                      res.data.isadmin,
                      session
                    );
                  }
                });
            } else {
              return alert("Login failed");
            }
          } else if (response.message === "Invalid Credentials") {
            return alert("Username or Password is incorrect");
          } else {
            return alert("Error occurred");
          }
        }
      })
      .catch(function (error) {
        console.error(error);
      });
  };
  const dispatchAndRedirect = function (userid, admin, session) {
    let isAdmin = false;
    if (admin === 1) {
      isAdmin = true;
    }
    setSession(session);
    dispatch(setUserIDAction(userid));
    dispatch(setIsAdminAction(isAdmin));
    if (isAdmin) {
      navigate("/pickorder", { replace: true }); // use this for coaches draft  navigate("/admin", { replace: true });
    } else {
      navigate("/client", { replace: true }); // use this for coaches draft navigate("/users", { replace: true });
    }
  };
  return (
    <div className={styles.loginContainer}>
      <div className={styles.overlay}></div>
      <div className={styles.loginBox}>
        <form onSubmit={handleLogin}>
          <h2 style={{ color: "white", fontWeight: "bolder" }}>Login</h2>
          <div className={styles.inputBox}>
            <span className={styles.icon}>
              <i className="fa-solid fa-envelope"></i>
            </span>
            <input
              type="text"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
          <div className={styles.inputBox}>
            <span className={styles.icon}>
              <i className="fa-solid fa-lock"></i>
            </span>
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassWord(e.target.value)}
              autoComplete="true"
            />
          </div>
          <div className={styles.rememberforgot}>
            <label>
              <input type="checkbox" /> Remember me
            </label>
          </div>
          <button type="submit" className={styles.button}>
            Login
          </button>
          <div className={styles.link}>
            <p></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
