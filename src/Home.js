import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login/Login";
import App from "./App";
import Users from "./Users";
import PickOrderHome from "./PickOrderHome";
import PickOrderClient from "./PickOrderClient";

const Home = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} /> {/* ✅ Correct placement */}
        <Route path="/users" element={<Users />} />
        <Route path="/admin" element={<App />} />
        <Route path="/pickorder" element={<PickOrderHome />} />
        <Route path="/client" element={<PickOrderClient />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Home;
