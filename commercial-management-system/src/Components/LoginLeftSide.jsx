
import React from "react";

import {
  Zap,
  Users,
  ClipboardCheck,
  BarChart3,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Sparkles,
  Globe2,
} from "lucide-react";

const LoginLeftSide = () => {

  const currentDate = new Date().getFullYear();

  const features = [
    {
      icon: Zap,
      title: "Real-Time Monitoring",
      description: "Monitor business operations instantly",
      color: "text-cyan-300",
      bg: "from-cyan-400/20 to-blue-500/10",
      border: "group-hover:border-cyan-400/40",
    },
    {
      icon: Users,
      title: "Supervisor Management",
      description: "Manage your workforce efficiently",
      color: "text-violet-300",
      bg: "from-violet-400/20 to-purple-500/10",
      border: "group-hover:border-violet-400/40",
    },
    {
      icon: ClipboardCheck,
      title: "Requirement Tracking",
      description: "Track and manage site requirements",
      color: "text-emerald-300",
      bg: "from-emerald-400/20 to-teal-500/10",
      border: "group-hover:border-emerald-400/40",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Make smarter business decisions",
      color: "text-orange-300",
      bg: "from-orange-400/20 to-amber-500/10",
      border: "group-hover:border-orange-400/40",
    },
  ];

  return (

    <div className="relative flex min-h-full h-full flex-col overflow-hidden bg-[#070B1A] text-white">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#101D45] via-[#0B1230] to-[#050816]" />

      {/* Glowing Background Effects */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute -left-32 -top-32 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[130px] animate-pulse" />

        <div className="absolute right-[-120px] top-[25%] h-[400px] w-[400px] rounded-full bg-cyan-500/15 blur-[120px]" />

        <div className="absolute bottom-[-150px] left-[25%] h-[400px] w-[400px] rounded-full bg-violet-600/20 blur-[130px]" />

        {/* Grid Pattern */}

        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

        {/* Decorative Circle */}

        <div className="absolute right-12 top-24 h-32 w-32 rounded-full border border-cyan-400/10" />

        <div className="absolute right-20 top-32 h-16 w-16 rounded-full border border-blue-400/10" />

      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-10 flex flex-1 flex-col justify-between p-7 sm:p-10 lg:p-10 xl:p-14">

        <div>

          {/* ================= LOGO ================= */}

          <div className="mb-10 flex items-center gap-4">

            <div className="flex h-16 items-center rounded-2xl border border-white/10 bg-white/5 px-3 shadow-xl shadow-blue-950/30 backdrop-blur-xl">

              <img
                src="/images/sundigo.png"
                alt="Sundigo Solar"
                className="h-12 w-auto object-contain"
              />

            </div>

            <div className="h-11 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />

            <div>

              <h2 className="text-lg font-black tracking-[3px] text-white">
                SUNDIGO
              </h2>

              <p className="mt-1 text-[9px] font-bold tracking-[3px] text-cyan-300">
                SOLAR SOLUTIONS
              </p>

            </div>

          </div>

          {/* ================= BADGE ================= */}

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 px-4 py-2.5 shadow-lg shadow-cyan-950/20 backdrop-blur-xl">

            <span className="relative flex h-2.5 w-2.5">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />

            </span>

            <span className="text-[10px] font-extrabold tracking-[1.5px] text-cyan-100 sm:text-xs">
              NEXT-GENERATION MANAGEMENT PLATFORM
            </span>

            <Sparkles size={15} className="text-cyan-300" />

          </div>

          {/* ================= MAIN HEADING ================= */}

          <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-5xl xl:text-6xl">

            Powering

            <span className="block mt-2 text-white">
              Smarter
            </span>

            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text pb-2 text-transparent">
              Commercial Operations.
            </span>

          </h1>

          {/* Heading Underline */}

          <div className="mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />

          {/* ================= DESCRIPTION ================= */}

          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base lg:text-[17px]">

            One powerful platform. Complete operational control.

            <span className="block mt-2 text-slate-400">
              Simplify your business operations by managing sites,
              supervisors, requirements and performance through
              one intelligent and centralized system.
            </span>

          </p>

          {/* ================= FEATURES ================= */}

          <div className="mt-9">

            <div className="mb-5 flex items-center gap-3">

              <div className="h-px w-8 bg-cyan-400/60" />

              <p className="text-[11px] font-extrabold tracking-[2px] text-cyan-200">
                POWERFUL PLATFORM FEATURES
              </p>

            </div>

            <div className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">

              {features.map((feature, index) => {

                const Icon = feature.icon;

                return (

                  <div
                    key={index}
                    className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.09] hover:shadow-xl ${feature.border}`}
                  >

                    {/* Hover Glow */}

                    <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-cyan-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Icon */}

                    <div className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${feature.bg} ${feature.color} transition-transform duration-300 group-hover:scale-110`}>

                      <Icon size={23} strokeWidth={2} />

                    </div>

                    {/* Feature Details */}

                    <div className="relative min-w-0 flex-1">

                      <h3 className="text-xs font-bold text-white sm:text-sm">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-[10px] leading-5 text-slate-400 sm:text-xs">
                        {feature.description}
                      </p>

                    </div>

                    {/* Arrow */}

                    <ArrowUpRight
                      size={17}
                      className="relative shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                    />

                  </div>

                );

              })}

            </div>

          </div>

          {/* ================= TRUST SECTION ================= */}

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">

                <ShieldCheck size={21} />

              </div>

              <div>

                <p className="text-xs font-bold text-slate-200">
                  Secure Platform
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  Protected Access
                </p>

              </div>

            </div>

            <div className="hidden h-8 w-px bg-white/10 sm:block" />

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">

                <Activity size={21} />

              </div>

              <div>

                <p className="text-xs font-bold text-slate-200">
                  Smart Operations
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  Centralized Tracking
                </p>

              </div>

            </div>

            <div className="hidden h-8 w-px bg-white/10 sm:block" />

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">

                <Globe2 size={21} />

              </div>

              <div>

                <p className="text-xs font-bold text-slate-200">
                  Unified System
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  One Platform
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= FOOTER ================= */}

        <div className="mt-10 border-t border-white/10 pt-6">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>

              <p className="text-xs font-semibold tracking-wide text-slate-300">

                Powered by{" "}

                <span className="font-bold text-cyan-300">
                  Sundigo Solar Solutions Pvt. Ltd.
                </span>

              </p>

              <p className="mt-2 max-w-md text-[10px] leading-5 text-white-500">

                Empowering smarter commercial operations through
                technology, transparency and intelligent management.

              </p>

            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-cyan-400/10 bg-cyan-400/5 px-3 py-2 sm:self-center">

              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

              <span className="text-[9px] font-bold tracking-wide text-cyan-200">
                COMMERCIAL MANAGEMENT SYSTEM
              </span>

            </div>

          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-4">

            <p className="text-[10px] tracking-wide text-white-600">
              © {currentDate} Sundigo Solar. All rights reserved.
            </p>

            <p className="text-[10px] text-white-600">
              Built for smarter operations.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

};

export default LoginLeftSide;
