import React from "react";
import { Toaster } from "react-hot-toast";

import LoginForm from "./Pages/LoginForm";
import Layout from "./Pages/Layout";

import { Route, Routes, Navigate } from "react-router-dom";

import Supervisor from "./Pages/Supervisor";
import Requirements from "./Pages/Requirements";
import LoginLanding from "./Pages/LoginLanding";
import Sites from "./Pages/Sites";
const App = () => {
  return (
    <>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "10px",
            background: "#1e293b",
            color: "#fff",
          },
        }}
      />

      <Routes>

        {/* Login Routes */}
        <Route path="/login" element={<LoginLanding />} />

        <Route
          path="/login/admin"
          element={
            <LoginForm
              title="ADMIN"
              role="ADMIN"
              subtitle="Manage your workplace"
            />
          }
        />

        <Route
          path="/login/supervisors"
          element={
            <LoginForm
              title="SUPERVISOR"
              role="SUPERVISOR"
              subtitle="Manage your workplace"
            />
          }
        />

        {/* Dashboard Layout */}
        <Route element={<Layout />}>


<Route path="/sites" element={<Sites/>}/>
          <Route
            path="/supervisors"
            element={<Supervisor />}
          />

          <Route
            path="/requirements"
            element={<Requirements />}
          />

        </Route>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 404 / Unknown Routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </>
  );
};

export default App;