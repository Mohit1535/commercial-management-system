import React, { useCallback, useEffect, useMemo, useState } from "react";

import { dummySupervisorData } from "../assets";

import {
  PlusIcon,
  Search,
  XIcon,
  Users,
  UserCheck,
  UserX,
  BriefcaseBusiness,
  ArrowUpRight,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import api from "../axios/api";
import SupervisorCard from "../Components/Supervisors/SupervisorCard";
import SupervisorForm from "../Components/Supervisors/supervisorForm";

const Supervisor = () => {
  const [supervisor, setSupervisor] = useState([]);
  const [showModel, setShowModel] = useState(false);
  const [editSupervisor, setEditSupervisor] = useState(null);

  const [loading, setLoading] = useState(true);
  const [selectedSites, setSelectedSites] = useState("");
  const [search, setSearch] = useState("");

  // FETCH SUPERVISORS
  const fetchSupervisor = useCallback(async() => {
    setLoading(true);

    try {
const response=await api.get("/supervisors");
setSupervisor(response.data);
    } catch (error) {
      console.error("Error fetching supervisors:", error);
      setSupervisor([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // INITIAL DATA LOADING
  useEffect(() => {
    fetchSupervisor();
  }, [fetchSupervisor]);

  // UNIQUE SITES
  const sites = useMemo(() => {
    const allSites = supervisor.flatMap((sup) => {
      if (Array.isArray(sup.sites)) {
        return sup.sites;
      }

      return sup.sites ? [sup.sites] : [];
    });

    return [...new Set(allSites.filter(Boolean))].map((site) => ({
      siteName: site,
    }));
  }, [supervisor]);

  // DASHBOARD STATISTICS
  const stats = useMemo(() => {
    const total = supervisor.length;

    const active = supervisor.filter(
      (sup) => sup.status?.toUpperCase() === "ACTIVE"
    ).length;

    const inactive = supervisor.filter(
      (sup) => sup.status?.toUpperCase() === "INACTIVE"
    ).length;

    return {
      total,
      active,
      inactive,
      sites: sites.length,
    };
  }, [supervisor, sites]);

  // STATUS CHANGE
  const handleStatusChange = async (sup) => {
    try {
      const newStatus =
        sup.status?.toUpperCase() === "ACTIVE" ? "INACTIVE" : "ACTIVE";

      setSupervisor((prev) =>
        prev.map((item) =>
          item._id === sup._id
            ? { ...item, status: newStatus }
            : item
        )
      );
    } catch (error) {
      console.error("Status update error:", error);
    }
  };

  // SEARCH AND FILTER
  const filtered = useMemo(() => {
    return supervisor.filter((sup) => {
      const fullName = `${sup.firstName || ""} ${sup.lastName || ""}`;

      const siteNames = Array.isArray(sup.sites)
        ? sup.sites.join(" ")
        : sup.sites || "";

      const searchText = `${fullName} ${siteNames}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesSite =
        !selectedSites ||
        (Array.isArray(sup.sites)
          ? sup.sites.includes(selectedSites)
          : sup.sites === selectedSites);

      return matchesSearch && matchesSite;
    });
  }, [supervisor, search, selectedSites]);

  // STAT CARD COMPONENT
  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div
        className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${color.bg} opacity-40 blur-2xl transition-all duration-300 group-hover:scale-150`}
      />

      <div className="relative flex items-start justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color.iconBg} ${color.text} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
        >
          <Icon size={23} />
        </div>

      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 group-hover:w-full" />

    </div>
  );

  return (
    <div className="min-h-screen animate-fade-in space-y-7 pb-10">

      {/* PAGE HEADER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 px-6 py-8 shadow-xl sm:px-8">

        {/* Background Decorations */}
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-md">
              <BriefcaseBusiness size={14} />
              Team Management
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Supervisor Management
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
              Manage your supervisors, monitor team activity, and keep track
              of assigned project sites.
            </p>
          </div>

          <button
            onClick={() => setShowModel(true)}
            className="group flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-blue-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl active:scale-95"
          >
            <PlusIcon
              size={19}
              className="transition-transform duration-300 group-hover:rotate-90"
            />
            Add Supervisor
            <ArrowUpRight size={16} />
          </button>

        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Supervisors"
          value={stats.total}
          icon={Users}
          color={{
            bg: "bg-blue-400",
            iconBg: "bg-blue-50",
            text: "text-blue-600",
          }}
          description="Registered team members"
        />

        <StatCard
          title="Active Supervisors"
          value={stats.active}
          icon={UserCheck}
          color={{
            bg: "bg-emerald-400",
            iconBg: "bg-emerald-50",
            text: "text-emerald-600",
          }}
          description="Currently active members"
        />

        <StatCard
          title="Inactive Supervisors"
          value={stats.inactive}
          icon={UserX}
          color={{
            bg: "bg-rose-400",
            iconBg: "bg-rose-50",
            text: "text-rose-600",
          }}
          description="Currently inactive members"
        />

        <StatCard
          title="Total Sites"
          value={stats.sites}
          icon={BriefcaseBusiness}
          color={{
            bg: "bg-violet-400",
            iconBg: "bg-violet-50",
            text: "text-violet-600",
          }}
          description="Unique assigned project sites"
        />

      </div>

      {/* SUPERVISOR SECTION */}
      <div className="space-y-5">

        {/* SECTION HEADING */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-800">
              Your Supervisors
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage your supervisor team.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <Users size={14} />
            {filtered.length} Members Found
          </div>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 md:flex-row">

            {/* SEARCH */}
            <div className="group relative flex-1">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
              />

              <input
                type="text"
                placeholder="Search by supervisor name or site..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                >
                  <XIcon size={17} />
                </button>
              )}

            </div>

            {/* SITE FILTER */}
            <div className="relative md:w-64">

              <SlidersHorizontal
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <select
                value={selectedSites}
                onChange={(e) => setSelectedSites(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                <option value="">All Sites</option>

                {sites.map((site) => (
                  <option key={site.siteName} value={site.siteName}>
                    {site.siteName}
                  </option>
                ))}

              </select>

            </div>

            {/* RESET FILTER */}
            {(search || selectedSites) && (
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedSites("");
                }}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                Reset Filters
              </button>
            )}

          </div>

        </div>

        {/* SUPERVISOR CARDS */}
        {loading ? (

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="h-14 w-14 rounded-full bg-slate-200" />

                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-1/2 rounded bg-slate-100" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-3 w-full rounded bg-slate-100" />
                  <div className="h-3 w-4/5 rounded bg-slate-100" />
                  <div className="h-10 w-full rounded-lg bg-slate-100" />
                </div>
              </div>
            ))}

          </div>

        ) : filtered.length === 0 ? (

          /* EMPTY STATE */
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-500">
              {search || selectedSites ? (
                <Search size={34} />
              ) : (
                <UserRound size={34} />
              )}
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-800">
              {search || selectedSites
                ? "No Supervisors Found"
                : "No Supervisors Yet"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
              {search || selectedSites
                ? "Try changing your search keyword or site filter to find supervisors."
                : "Start building your team by adding your first supervisor."}
            </p>

            {search || selectedSites ? (
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedSites("");
                }}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Clear Filters
              </button>
            ) : (
              <button
                onClick={() => setShowModel(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg"
              >
                <PlusIcon size={17} />
                Add First Supervisor
              </button>
            )}

          </div>

        ) : (

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filtered.map((sup) => (
              <SupervisorCard
                key={sup._id}
                supervisor={sup}
                onEdit={setEditSupervisor}
                onDelete={fetchSupervisor}
                onStatusChange={handleStatusChange}
              />
            ))}

          </div>

        )}

      </div>

      {/* ADD SUPERVISOR MODAL */}
      {showModel && (

        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setShowModel(false)}
        >

          <div
            className="my-4 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="relative overflow-hidden bg-gradient-to-r from-blue-950 to-indigo-800 px-6 py-6 sm:px-8">

              <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

              <div className="relative flex items-center justify-between">

                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-200">
                    <PlusIcon size={14} />
                    NEW TEAM MEMBER
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    Add Supervisor
                  </h2>

                  <p className="mt-1 text-sm text-blue-100/70">
                    Enter the details to add a new supervisor.
                  </p>
                </div>

                <button
                  onClick={() => setShowModel(false)}
                  className="rounded-xl bg-white/10 p-2.5 text-white transition hover:rotate-90 hover:bg-white/20"
                >
                  <XIcon size={20} />
                </button>

              </div>

            </div>

            <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-8">

              <SupervisorForm
                onSuccess={() => {
                  setShowModel(false);
                  fetchSupervisor();
                }}
                onCancel={() => setShowModel(false)}
              />

            </div>

          </div>

        </div>

      )}

      {/* EDIT SUPERVISOR MODAL */}
      {editSupervisor && (

        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setEditSupervisor(null)}
        >

          <div
            className="my-4 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="relative overflow-hidden bg-gradient-to-r from-indigo-950 to-blue-800 px-6 py-6 sm:px-8">

              <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

              <div className="relative flex items-center justify-between">

                <div>
                  <div className="mb-2 text-xs font-medium text-indigo-200">
                    UPDATE TEAM MEMBER
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    Edit Supervisor
                  </h2>

                  <p className="mt-1 text-sm text-blue-100/70">
                    Update supervisor profile information.
                  </p>
                </div>

                <button
                  onClick={() => setEditSupervisor(null)}
                  className="rounded-xl bg-white/10 p-2.5 text-white transition hover:rotate-90 hover:bg-white/20"
                >
                  <XIcon size={20} />
                </button>

              </div>

            </div>

            <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-8">

              <SupervisorForm
                initialData={editSupervisor}
                supervisor={editSupervisor}
                onSuccess={() => {
                  setEditSupervisor(null);
                  fetchSupervisor();
                }}
                onCancel={() => setEditSupervisor(null)}
              />

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Supervisor;