import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Update from "./pages/Update";
import Login from "./components/Login";
import {Toaster} from 'react-hot-toast'
import Analytics from "./pages/Analytics";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;

export const currency = "₹";
const App = () => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : ""
  );

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);
  return (
    <div className="bg-gray-50 min-h-screen">
      <Toaster/>
      
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <hr className="border-gray-300" />
          <div className="flex w-full">
            <Sidebar />
            <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base">
              <Routes>
                <Route path="/" element={<Dashboard token={token} />} />
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
                <Route path="/update/:id" element={<Update token={token} />} />
                <Route path="/analytics" element={<Analytics token={token} />} />
                <Route path="/customers" element={<Customers token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      )}
      
    </div>
  );
};

export default App;
