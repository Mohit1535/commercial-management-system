
import React, { useState } from "react";

import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Loader2,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import LoginLeftSide from "../Components/LoginLeftSide";

import api from "../axios/api";
import { useAuth } from "../Context/authContext.jsx";
const LoginForm = ({ title, role, subtitle }) => {

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const {login}=useAuth();
  const navigate=useNavigate();
  const {user}=useAuth();
  const isAdmin=user?.role==="ADMIN"
  // Login Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!userName.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);
const user=await login(
  userName,
  password,
  role
);
{isAdmin?navigate("/supervisors"):navigate("/requirements")};
console.log(user);

      // Connect your existing login API here.
      // Example:
      // await login({ userName, password, role });

    } catch (err) {

setError(
    err.response?.data?.error ||
    err.response?.data?.message ||
    "Something went wrong. Please try again."
);

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-50">

      {/* ================= LEFT BRANDING PANEL ================= */}

      <div className="hidden lg:block min-h-screen">
        <LoginLeftSide />
      </div>


      {/* ================= RIGHT LOGIN PANEL ================= */}

      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-5 py-12 sm:px-10">

        {/* Background Animation */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-[100px] animate-pulse" />

          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-200/40 blur-[100px] animate-pulse" />

          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-100/60" />

          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-100/40" />

        </div>


        {/* Login Container */}

        <div className="relative z-10 w-full max-w-md animate-[fadeIn_0.7s_ease-out]">

          {/* Top Badge */}

          <div className="mb-7 flex justify-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-xl">

              <Sparkles size={15} className="text-indigo-600" />

              <span className="text-xs font-bold tracking-wider text-indigo-700">
                SECURE AUTHENTICATION
              </span>

            </div>

          </div>


          {/* Login Card */}

          <div className="overflow-hidden rounded-[28px] border border-white bg-white/90 shadow-[0_25px_80px_-20px_rgba(79,70,229,0.20)] backdrop-blur-2xl">


            {/* Card Header */}

            <div className="relative overflow-hidden bg-gradient-to-br from-[#111C46] via-[#252B69] to-[#4338CA] px-7 py-9 text-center sm:px-10">

              {/* Header Glow */}

              <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" />

              <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-indigo-400/30 blur-3xl" />


              {/* Icon */}

              <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-2xl shadow-indigo-950/30 backdrop-blur-xl transition-transform duration-500 hover:scale-110 hover:rotate-3">

                <ShieldCheck size={38} strokeWidth={1.7} />

                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-indigo-700 bg-emerald-400">

                  <span className="h-1.5 w-1.5 rounded-full bg-white" />

                </span>

              </div>


              {/* Heading */}

              <h1 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-4xl">

                Welcome Back!

              </h1>

              <p className="relative mt-3 text-sm leading-6 text-indigo-100/80">

                {subtitle || "Sign in to continue to your dashboard."}

              </p>


              {/* Role Badge */}

              <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">

                <span className="h-2 w-2 rounded-full bg-emerald-400" />

                <span className="text-xs font-bold tracking-[2px] text-white">

                  {title || "USER"} PORTAL

                </span>

              </div>

            </div>


            {/* ================= FORM SECTION ================= */}

            <div className="px-7 py-9 sm:px-10">


              {/* Form Heading */}

              <div className="mb-7">

                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">

                  Sign In

                </h2>

                <p className="mt-2 text-sm text-slate-500">

                  Enter your credentials to access your account.

                </p>

              </div>


              {/* Error Message */}

              {error && (

                <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">

                  <span className="font-bold">!</span>

                  {error}

                </div>

              )}


              {/* Login Form */}

              <form onSubmit={handleSubmit} className="space-y-6">


                {/* Username */}

                <div>

                  <label className="mb-2 block text-sm font-bold text-slate-700">

                    Username / Email

                  </label>

                  <div className="group relative">

                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 transition-colors group-focus-within:text-indigo-600">

                      <UserRound size={19} />

                    </div>

                    <input
                      type="text"
                      name="username"
                      value={userName}
                      onChange={(e) => {
                        setUserName(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter your username or email"
                      autoComplete="username"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-4 pl-12 pr-4 text-sm font-medium text-slate-800 outline-none transition-all duration-300 placeholder:font-normal placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                </div>


                {/* Password */}

                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <label className="block text-sm font-bold text-slate-700">

                      Password

                    </label>

                  </div>

                  <div className="group relative">

                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 transition-colors group-focus-within:text-indigo-600">

                      <LockKeyhole size={19} />

                    </div>

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-4 pl-12 pr-12 text-sm font-medium text-slate-800 outline-none transition-all duration-300 placeholder:font-normal placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 transition-colors hover:text-indigo-600"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >

                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}

                    </button>

                  </div>

                </div>


                {/* Submit Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 py-4 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/30 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                >

                  {/* Button Shine */}

                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <span className="relative flex items-center gap-3">

                    {loading ? (
                      <>
                        <Loader2 size={19} className="animate-spin" />
                        Signing In...
                      </>
                    ) : (
                      <>
                        Sign In To Dashboard

                        <ArrowRight
                          size={19}
                          className="transition-transform duration-300 group-hover:translate-x-2"
                        />
                      </>
                    )}

                  </span>

                </button>

              </form>


              {/* Security Notice */}

              <div className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-3">

                <ShieldCheck size={17} className="shrink-0 text-emerald-600" />

                <p className="text-xs font-medium text-slate-500">

                  Your credentials are protected by secure authentication.

                </p>

              </div>


              {/* Back To Login */}

              <div className="mt-6 text-center">

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-800"
                >

                  Back to Portal Selection

                  <ArrowRight size={15} />

                </Link>

              </div>

            </div>

          </div>


          {/* Footer */}

          <div className="mt-7 text-center">

            <p className="text-xs font-semibold text-slate-500">

              © {new Date().getFullYear()} Sundigo Solar Solutions Pvt. Ltd.

            </p>

            <p className="mt-2 text-[11px] text-slate-400">

              Commercial Management System

            </p>

            <div className="mt-4 flex items-center justify-center gap-2">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

              <span className="text-[10px] font-medium tracking-wide text-slate-400">

                SECURE SYSTEM ACCESS

              </span>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
};

export default LoginForm;
