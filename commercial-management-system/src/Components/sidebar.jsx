
import React, { useState } from "react";

import {
    ListIcon,
    UsersIcon,
    XIcon,
    ChevronRightIcon,
    ShieldCheckIcon,
    MenuIcon,
    LogOutIcon,
    MapPin,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/authContext";

const Sidebar = () => {

    const { user, logout } = useAuth();

    const { pathname } = useLocation();
    const navigate = useNavigate();

    const [mobileOpen, setMobileOpen] = useState(false);

    // LOGGED-IN USER DATA
    const userName = user?.userName || "User";

    const userRole = user?.role?.toUpperCase() || "SUPERVISOR";

    // NAVIGATION ITEMS
    const navItems = [
        {
            name: "Supervisors",
            icon: UsersIcon,
            href: "/supervisors",
            role: ["ADMIN"],
        },
        {
            name: "Requirements",
            icon: ListIcon,
            href: "/requirements",
            role: ["ADMIN", "SUPERVISOR"],
        },
        {
            name: "Sites",
            icon: MapPin,
            href: "/sites",
            role: ["ADMIN"],
        },
    ];

    // FILTER NAVIGATION BASED ON ROLE
    const filteredNavItems = navItems.filter((item) =>
        item.role.includes(userRole)
    );

    // CHECK ACTIVE ROUTE
    const isActive = (href) => {
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    // HANDLE LOGOUT
    const handleLogout = () => {
        setMobileOpen(false);
        logout();
        navigate("/login", { replace: true });
    };

    // SIDEBAR CONTENT
    const sidebarContent = (
        <div className="flex flex-col h-full">

            {/* LOGO SECTION */}

            <div className="px-5 pt-6 pb-6 border-b border-white/10">

                <div className="flex items-center justify-between">

                    <Link
                        to="/"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3"
                    >

                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-indigo-500/10 overflow-hidden">

                            <img
                                src="/images/sundigo.png"
                                alt="Sundigo Logo"
                                className="w-full h-full object-contain p-1"
                            />

                        </div>

                        <div>

                            <h2 className="font-bold text-[15px] text-white tracking-wide">
                                Supervisors MS
                            </h2>

                            <p className="text-[11px] text-slate-400 font-medium mt-1">
                                Management System
                            </p>

                        </div>

                    </Link>

                    {/* MOBILE CLOSE BUTTON */}

                    <button
                        onClick={() => setMobileOpen(false)}
                        className="lg:hidden text-slate-400 hover:text-white transition"
                    >
                        <XIcon size={21} />
                    </button>

                </div>

            </div>


            {/* USER PROFILE */}

            <div className="mx-4 mt-5 mb-6">

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/[0.08]">

                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shrink-0">

                        <span className="text-white text-lg font-bold">
                            {userName.charAt(0).toUpperCase()}
                        </span>

                    </div>

                    <div className="min-w-0 flex-1">

                        <p className="text-sm font-semibold text-white truncate">
                            {userName}
                        </p>

                        <div className="flex items-center gap-1.5 mt-1">

                            <ShieldCheckIcon
                                size={12}
                                className="text-emerald-400"
                            />

                            <p className="text-[10px] text-slate-400 font-medium tracking-wide">
                                {userRole}
                            </p>

                        </div>

                    </div>

                    <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />

                </div>

            </div>


            {/* NAVIGATION */}

            <div className="px-4 flex-1">

                <p className="text-[10px] uppercase tracking-[2px] font-bold text-slate-500 px-3 mb-3">
                    Main Menu
                </p>

                <nav className="space-y-1.5">

                    {filteredNavItems.map((item) => {

                        const active = isActive(item.href);

                        const Icon = item.icon;

                        return (

                            <Link
                                key={item.name}
                                to={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`
                                    relative flex items-center gap-3
                                    px-3.5 py-3 rounded-xl
                                    text-[13px] font-medium
                                    transition-all duration-300 group
                                    ${
                                        active
                                            ? "bg-indigo-500/15 text-white shadow-inner shadow-indigo-500/10"
                                            : "text-slate-400 hover:text-white hover:bg-white/[0.06]"
                                    }
                                `}
                            >

                                {/* ACTIVE INDICATOR */}

                                {active && (

                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.7)]" />

                                )}

                                {/* ICON */}

                                <Icon
                                    size={18}
                                    strokeWidth={active ? 2.2 : 1.8}
                                    className={`
                                        shrink-0 transition-all duration-300
                                        ${
                                            active
                                                ? "text-indigo-400"
                                                : "text-slate-500 group-hover:text-indigo-300"
                                        }
                                    `}
                                />

                                {/* LABEL */}

                                <span className="flex-1">
                                    {item.name}
                                </span>

                                {/* ACTIVE ARROW */}

                                {active && (

                                    <ChevronRightIcon
                                        size={16}
                                        className="text-indigo-400"
                                    />

                                )}

                            </Link>

                        );

                    })}

                </nav>

            </div>


            {/* BOTTOM SECTION */}

            <div className="p-4 border-t border-white/10">

                <div className="rounded-xl p-4 bg-gradient-to-br from-indigo-500/15 to-violet-500/5 border border-indigo-400/10">

                    <div className="flex items-center gap-2 mb-2">

                        <ShieldCheckIcon
                            size={16}
                            className="text-indigo-400"
                        />

                        <span className="text-xs font-semibold text-white">
                            Secure Workspace
                        </span>

                    </div>

                    <p className="text-[10px] text-slate-400 leading-relaxed">
                        Manage your team and requirements from one place.
                    </p>

                </div>


                {/* LOGOUT BUTTON */}

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-3 mt-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
                >

                    <LogOutIcon size={18} />

                    <span>
                        Logout
                    </span>

                </button>


                <p className="text-center text-[10px] text-slate-600 mt-4">
                    © 2026 Sundigo Management System
                </p>

            </div>

        </div>
    );


    return (

        <>

            {/* MOBILE MENU BUTTON */}

            <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-40 p-2.5 rounded-xl bg-slate-900 text-white shadow-lg hover:bg-slate-800 transition"
            >
                <MenuIcon size={21} />
            </button>


            {/* DESKTOP SIDEBAR */}

            <aside className="hidden lg:flex fixed left-0 top-0 z-40 w-[260px] h-screen bg-[#101827] border-r border-white/[0.06] flex-col shadow-2xl">

                {sidebarContent}

            </aside>


            {/* MOBILE OVERLAY */}

            {mobileOpen && (

                <div
                    className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                >

                    <aside
                        className="w-[280px] max-w-[85vw] h-full bg-[#101827] shadow-2xl animate-slide-in"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {sidebarContent}

                    </aside>

                </div>

            )}

        </>

    );

};

export default Sidebar;
