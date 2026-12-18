import React from "react";
import { Outlet, Navigate } from "react-router-dom";

import Sidebar from "../Components/sidebar";
import Loading from "../Components/Loading.jsx";
import { useAuth } from "../Context/authContext.jsx";

const Layout = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen">

      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="ml-[260px] min-w-0 min-h-screen overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default Layout;