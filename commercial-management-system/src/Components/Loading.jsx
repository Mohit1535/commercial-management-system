import React, { useEffect, useState } from "react";
import {
  Building2,
  BriefcaseBusiness,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

const STATUS_MESSAGES = [
  "Connecting to workspace...",
  "Syncing projects & sites...",
  "Loading supervisor records...",
  "Securing your session...",
];

const Loading = () => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-slate-950">
      {/* Deep Gradient Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,58,138,0.45),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(79,70,229,0.35),transparent_55%)]" />

      {/* Subtle Architectural Grid with Radial Fade */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(circle at center, black 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 35%, transparent 80%)",
        }}
      />

      {/* Ambient Drifting Glows */}
      <div className="loader-orb-1 pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[110px]" />
      <div className="loader-orb-2 pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-indigo-500/25 blur-[110px]" />

      {/* Outer Orbital Radar Rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] animate-[spin_28s_linear_infinite]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-400/60 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-indigo-300/10 animate-[spin_20s_linear_infinite_reverse]">
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300/60 shadow-[0_0_10px_rgba(103,232,249,0.9)]" />
      </div>

      {/* Main Loader Card */}
      <div className="loader-card-enter relative z-10 w-full max-w-md px-5">
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-slate-900/55 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-10">
          {/* Top Specular Edge Highlight */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />

          {/* Brand Logo */}
          <div className="mb-8 flex items-center justify-center gap-3.5">
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 shadow-lg shadow-blue-500/35 ring-1 ring-white/20">
              <div className="loader-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <Building2 size={25} className="relative text-white" />
            </div>

            <div className="text-left">
              <h1 className="text-xl font-extrabold tracking-wider text-white">
                COMMERCIAL
              </h1>
              <p className="text-[10px] font-semibold tracking-[3px] text-blue-300/90">
                MANAGEMENT SYSTEM
              </p>
            </div>
          </div>

          {/* 3-Layer Orbital Spinner */}
          <div className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center">
            {/* Soft Core Halo */}
            <div className="loader-core-pulse absolute h-28 w-28 rounded-full bg-blue-500/20 blur-xl" />

            {/* Outer Track & Arc */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-400/10" />
            <div className="absolute inset-0 animate-[spin_1.6s_linear_infinite] rounded-full border-2 border-transparent border-t-cyan-300 border-r-blue-500 drop-shadow-[0_0_8px_rgba(56,189,248,0.65)]" />

            {/* Middle Dashed Ring */}
            <div className="absolute inset-3.5 animate-[spin_4s_linear_infinite_reverse] rounded-full border-2 border-dashed border-indigo-400/45" />

            {/* Inner Accent Ring */}
            <div className="absolute inset-7 animate-[spin_2.4s_linear_infinite] rounded-full border border-transparent border-b-indigo-300/70 border-l-blue-400/70" />

            {/* Center Core Icon Box */}
            <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-blue-500/25 via-indigo-500/20 to-slate-900/40 shadow-inner shadow-blue-400/25 backdrop-blur-md">
              <div className="loader-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <BriefcaseBusiness
                size={33}
                className="loader-icon-breathe relative text-blue-200 drop-shadow-[0_0_12px_rgba(147,197,253,0.5)]"
              />
            </div>

            {/* Orbiting Beacon Dots */}
            <div className="absolute inset-0 animate-[spin_3s_linear_infinite]">
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,1)]" />
            </div>
            <div className="absolute inset-3.5 animate-[spin_4.5s_linear_infinite_reverse]">
              <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,1)]" />
            </div>
          </div>

          {/* Loading Text */}
          <h2 className="bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
            Preparing Your Workspace
          </h2>

          <p className="mx-auto mt-2.5 max-w-xs text-sm leading-relaxed text-blue-100/65">
            Organizing your projects, supervisors, and business operations.
          </p>

          {/* Dynamic Progress Section */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span
                key={stepIndex}
                className="loader-status-fade text-xs font-medium tracking-wide text-blue-200"
              >
                {STATUS_MESSAGES[stepIndex]}
              </span>

              <LoaderCircle
                size={15}
                className="shrink-0 animate-spin text-cyan-300"
              />
            </div>

            {/* Luminous Indeterminate Track */}
            <div className="relative h-2 overflow-hidden rounded-full bg-slate-950/60 ring-1 ring-white/10">
              <div className="loader-bar-flow h-full w-2/5 rounded-full bg-gradient-to-r from-blue-500 via-cyan-300 to-indigo-400 shadow-[0_0_16px_rgba(56,189,248,0.8)]" />
            </div>

            {/* Step Indicator Dots */}
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {STATUS_MESSAGES.map((msg, idx) => (
                <span
                  key={msg}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === stepIndex
                      ? "w-5 bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.8)]"
                      : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Bottom Trust Badges */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
              <ShieldCheck size={12} className="text-emerald-400" />
              Encrypted
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-400/10 px-2.5 py-1 text-[10px] font-medium text-blue-200">
              <Building2 size={12} className="text-blue-400" />
              Business Suite
            </span>

            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-blue-100/70">
              Enterprise
            </span>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-[11px] font-medium tracking-[0.22em] text-blue-200/40">
          POWERED BY COMMERCIAL MANAGEMENT SYSTEM
        </p>
      </div>

      {/* Custom Keyframe Animations */}
      <style>{`
        @keyframes loaderCardEnter {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes loaderOrbDrift {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(28px, -22px) scale(1.12);
          }
        }

        @keyframes loaderSheen {
          0% {
            transform: translateX(-140%) skewX(-20deg);
          }
          45%, 100% {
            transform: translateX(180%) skewX(-20deg);
          }
        }

        @keyframes loaderCorePulse {
          0%, 100% {
            opacity: 0.45;
            transform: scale(0.95);
          }
          50% {
            opacity: 0.85;
            transform: scale(1.15);
          }
        }

        @keyframes loaderIconBreathe {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }

        @keyframes loaderStatusFade {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes loaderBarFlow {
          0% {
            transform: translateX(-120%);
          }
          50% {
            transform: translateX(85%);
          }
          100% {
            transform: translateX(270%);
          }
        }

        .loader-card-enter {
          animation: loaderCardEnter 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .loader-orb-1 {
          animation: loaderOrbDrift 9s ease-in-out infinite;
        }

        .loader-orb-2 {
          animation: loaderOrbDrift 11s ease-in-out infinite reverse;
        }

        .loader-sheen {
          animation: loaderSheen 3.2s ease-in-out infinite;
        }

        .loader-core-pulse {
          animation: loaderCorePulse 2.6s ease-in-out infinite;
        }

        .loader-icon-breathe {
          animation: loaderIconBreathe 2.4s ease-in-out infinite;
        }

        .loader-status-fade {
          animation: loaderStatusFade 0.35s ease-out forwards;
        }

        .loader-bar-flow {
          animation: loaderBarFlow 1.7s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .loader-card-enter,
          .loader-orb-1,
          .loader-orb-2,
          .loader-sheen,
          .loader-core-pulse,
          .loader-icon-breathe,
          .loader-status-fade,
          .loader-bar-flow {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Loading;