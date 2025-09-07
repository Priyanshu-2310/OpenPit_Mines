import React from "react";
import Login from "./components/Login";
import { Route, Routes } from "react-router-dom";
import Sign from "./components/Sign";
import Dashboard from "./components/Dashboard";

const App = () => {
  return (
    <div className="bg-zinc-900 flex flex-col  items-center justify-center h-screen w-full">
      <Routes>
        <Route path="/" element={<Sign />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/:id" element={<Dashboard />}></Route>
      </Routes>
    </div>
  );
};

export default App;
