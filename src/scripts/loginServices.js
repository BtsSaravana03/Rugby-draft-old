import axios from "axios";
import { api } from "../variables";
export const setSession = function (session) {
  sessionStorage.setItem("rugbySession", session);
};
export const getSession = function () {
  return sessionStorage.getItem("rugbySession");
};
export const checkSession = async function (userid) {
  let session = getSession();
  if (!session) return false;
  try {
    const response = await axios.get(
      `${api}CheckSession?UserID=${userid}&SessionID=${session}`
    );
    return response.data.status;
  } catch (error) {
    console.error("Error checking session:", error);
    return false;
  }
};
