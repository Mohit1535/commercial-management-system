
import React, { useState } from "react";
import { Outlet, Navigate } from "react-router-dom";

import Sidebar from "../Components/sidebar";
import Loading from "../Components/Loading.jsx";

const Layout = () => {

  const [loading, setLoading] = useState(false);

  // If authentication is not implemented yet,
  // keep this true.
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="lg:ml-[260px] min-h-screen p-5 lg:p-8 pt-20 lg:pt-8">

        <Outlet />

      </main>

    </div>
  );
};

export default Layout;
