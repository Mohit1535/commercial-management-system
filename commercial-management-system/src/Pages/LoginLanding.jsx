
import React from "react";
import {
  ShieldCheck,
  Users,
  ArrowRight,
  Sparkles,
  LockKeyhole,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import LoginLeftSide from "../Components/LoginLeftSide";

const LoginLanding = () => {

  const portalOptions = [
    {
      to: "/login/admin",
      title: "Administrator Portal",
      subtitle: "ADMIN ACCESS",
      description:
        "A centralized platform to manage commercial activities, requirements, supervisors, sites and overall business operations in real time.",
      icon: ShieldCheck,
      gradient: "from-blue-600 to-indigo-600",
      lightBg: "bg-blue-50",
      iconColor: "text-blue-600",
      badge: "Management Access",
    },
    {
      to: "/login/supervisors",
      title: "Supervisor Portal",
      subtitle: "SUPERVISOR ACCESS",
      description:
        "Manage site requirements, track stocks, submit updates and monitor assigned site activities efficiently from one place.",
      icon: Users,
      gradient: "from-cyan-500 to-blue-600",
      lightBg: "bg-cyan-50",
      iconColor: "text-cyan-600",
      badge: "Operational Access",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">

      {/* LEFT SECTION */}
      <div className="w-full lg:w-1/2 min-h-[500px] lg:min-h-screen">
        <LoginLeftSide />
      </div>

      {/* RIGHT SECTION */}
      <div className="relative flex w-full lg:w-1/2 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-5 py-12 sm:px-10 lg:px-12 xl:px-16">

        {/* Background Decoration */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />

        {/* Main Content */}
        <div className="relative z-10 w-full max-w-xl">

          {/* Header Badge */}
          <div className="mb-7 flex justify-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-5 py-2 shadow-sm">

              <Sparkles size={16} className="text-indigo-600" />

              <span className="text-xs font-bold tracking-wider text-indigo-700">
                SECURE ACCESS PORTAL
              </span>

            </div>

          </div>

          {/* Heading */}
          <div className="mb-10 text-center">

            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">

              Welcome

              <span className="block bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Back!
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-500 sm:text-lg">
              Choose your access portal to continue to the
              Sundigo Operations & Maintenance Management System.
            </p>

          </div>

          {/* Portal Cards */}
          <div className="space-y-5">

            {portalOptions.map((portal) => {

              const Icon = portal.icon;

              return (

                <Link
                  key={portal.to}
                  to={portal.to}
                  className="group block outline-none"
                >

                  <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-[0_20px_50px_rgb(79,70,229,0.12)] sm:p-7">

                    {/* Hover Background */}
                    <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-indigo-100/70 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100" />

                    <div className="relative">

                      {/* Card Top */}
                      <div className="flex items-center justify-between">

                        <span className={`rounded-full ${portal.lightBg} px-3 py-1.5 text-[10px] font-extrabold tracking-widest ${portal.iconColor}`}>
                          {portal.subtitle}
                        </span>

                        <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
                          <LockKeyhole size={13} />
                          Secure
                        </span>

                      </div>

                      {/* Card Content */}
                      <div className="mt-6 flex items-start gap-5">

                        {/* Icon */}
                        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${portal.gradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>

                          <Icon size={30} strokeWidth={2} />

                        </div>

                        {/* Text */}
                        <div className="min-w-0 flex-1">

                          <h3 className="text-lg font-extrabold text-slate-800 transition-colors group-hover:text-indigo-600 sm:text-xl">

                            {portal.title}

                          </h3>

                          <p className="mt-1 text-xs font-semibold text-slate-400">
                            {portal.badge}
                          </p>

                          <p className="mt-3 text-sm leading-6 text-slate-500">
                            {portal.description}
                          </p>

                        </div>

                      </div>

                      {/* Card Footer */}
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

                        <span className="text-sm font-bold text-indigo-600">
                          Access Portal
                        </span>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-indigo-600 group-hover:text-white">

                          <ArrowRight size={18} />

                        </div>

                      </div>

                    </div>

                  </div>

                </Link>

              );

            })}

          </div>

          {/* Security Notice */}
          <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">

            <LockKeyhole size={14} />

            <p className="text-xs font-medium">
              Protected access for authorized personnel only
            </p>

          </div>

          {/* Footer */}
          <div className="mt-10 border-t border-slate-200 pt-6 text-center">

            <p className="text-sm font-semibold text-slate-500">
              © {new Date().getFullYear()}{" "}
              <span className="text-indigo-600">
                Sundigo Solar Solutions Pvt. Ltd.
              </span>
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Commercial Management System
            </p>

            <div className="mt-4 flex items-center justify-center gap-2">

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-[11px] font-medium text-slate-400">
                System Access Portal
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default LoginLanding;
