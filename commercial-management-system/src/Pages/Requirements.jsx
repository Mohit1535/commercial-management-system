import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  ArrowUpRight,
  ClipboardList,
  CheckCircle,
  XCircle,
  Clock,
  PauseCircle,
  Truck,
  PlusIcon,
  XIcon,
  Search,
  Calendar,
  MapPin,
  RotateCcw,
  RefreshCw,
  Pencil,
  Inbox,
} from "lucide-react";

import Loading from "../Components/Loading";
import api from "../axios/api";
import toast from "react-hot-toast";
import { useAuth } from "../Context/authContext";
import RequirementForm from "../Components/Requirements/RequirementsForm";
import RequirementTable from "../Components/Requirements/RequirementsTable";

const getSiteName = (site) => {
  if (typeof site === "string") return site;
  return site?.siteName || site?.name || "";
};

// Smoothly animates numbers when mounting or when counts update
const useCountUp = (targetValue, duration = 650) => {
  const [displayValue, setDisplayValue] = useState(0);
  const previousRef = useRef(0);

  useEffect(() => {
    const startValue = previousRef.current;
    const endValue = Number(targetValue) || 0;

    if (startValue === endValue) {
      setDisplayValue(endValue);
      return;
    }

    let animationFrame;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (endValue - startValue) * eased);

      setDisplayValue(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        previousRef.current = endValue;
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [targetValue, duration]);

  return displayValue;
};

const AnimationStyles = () => (
  <style>{`
    @keyframes reqSlideUp {
      from {
        opacity: 0;
        transform: translateY(16px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes reqBackdropIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes reqModalIn {
      from {
        opacity: 0;
        transform: translateY(18px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes reqPopIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes reqFloatSlow {
      0%, 100% {
        transform: translate(0px, 0px) scale(1);
      }
      50% {
        transform: translate(12px, -14px) scale(1.06);
      }
    }

    @keyframes reqFloatGentle {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-6px);
      }
    }

    .req-enter {
      opacity: 0;
      animation: reqSlideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .req-backdrop-in {
      animation: reqBackdropIn 0.22s ease-out forwards;
    }

    .req-modal-in {
      animation: reqModalIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .req-pop-in {
      animation: reqPopIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .req-float-slow {
      animation: reqFloatSlow 8s ease-in-out infinite;
    }

    .req-float-gentle {
      animation: reqFloatGentle 3s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      .req-enter,
      .req-backdrop-in,
      .req-modal-in,
      .req-pop-in,
      .req-float-slow,
      .req-float-gentle {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `}</style>
);

const StatCard = ({
  title,
  value,
  total,
  icon: Icon,
  theme,
  description,
  index = 0,
}) => {
  const animatedValue = useCountUp(value);
  const isTotal = title === "Total Requirements";
  const percentage =
    total > 0 && !isTotal ? Math.round((value / total) * 100) : null;
  const barWidth = isTotal ? (total > 0 ? 100 : 0) : percentage ?? 0;

  return (
    <div
      style={{ animationDelay: `${80 + index * 65}ms` }}
      className="req-enter group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-slate-300/90 hover:shadow-xl hover:shadow-slate-200/60"
    >
      <div
        className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${theme.glow} opacity-20 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-35`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${theme.dot} transition-transform duration-300 group-hover:scale-125`}
            />
            <p className="truncate text-xs font-semibold uppercase tracking-wider text-slate-500">
              {title}
            </p>
          </div>

          <div className="mt-3 flex items-baseline gap-2.5">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
              {animatedValue}
            </h3>
            {percentage !== null && (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition-transform duration-300 group-hover:scale-105 ${theme.badge}`}
              >
                {percentage}%
              </span>
            )}
          </div>

          <p className="mt-1.5 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${theme.iconBorder} ${theme.iconBg} ${theme.text} shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-6 group-hover:scale-110`}
        >
          <Icon size={22} />
        </div>
      </div>

      {/* Animated share progress track */}
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          style={{ width: `${barWidth}%` }}
          className={`h-full rounded-full bg-gradient-to-r ${theme.bar} transition-all duration-700 ease-out`}
        />
      </div>
    </div>
  );
};

const ModalShell = ({ title, subtitle, icon: Icon, onClose, children }) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="req-backdrop-in fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="req-modal-in my-4 w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200/40 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 px-6 py-6 sm:px-8">
          <div className="req-float-slow pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-blue-400/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-indigo-400/15 blur-2xl" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-blue-100 backdrop-blur-md">
                <Icon size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {title}
                </h2>
                <p className="mt-1 text-sm text-blue-100/75">{subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-xl border border-white/10 bg-white/10 p-2.5 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/20 active:scale-90"
            >
              <XIcon size={18} />
            </button>
          </div>
        </div>

        <div className="max-h-[75vh] overflow-y-auto bg-slate-50/40 p-5 sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

const Requirements = () => {
  const [requirements, setRequirements] = useState([]);
  const [showModel, setShowModel] = useState(false);
  const [editModel, setEditModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSites, setSelectedSites] = useState("");
  const [sites, setSites] = useState([]);

  const { user } = useAuth();
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  // FETCH REQUIREMENTS
  const fetchRequirements = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    try {
      const response = await api.get("/requirements");
      const data = response.data?.data;
      setRequirements(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(
        "Requirements API Error:",
        error.response?.data || error.message
      );
      toast.error(
        error.response?.data?.message || "Failed to fetch requirements"
      );
      setRequirements([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // FETCH SITES
  const fetchSites = useCallback(async () => {
    try {
      const response = await api.get("/supervisors/my-supervisors");
      const siteData = response.data?.supervisor?.sites || [];
      setSites(Array.isArray(siteData) ? siteData : []);
    } catch (error) {
      console.error(
        "Fetch Sites Error:",
        error.response?.data || error.message
      );
    }
  }, []);

  useEffect(() => {
    fetchRequirements();
    fetchSites();
  }, [fetchRequirements, fetchSites]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await api.delete(`/requirements/${id}`);
      toast.success("Deleted successfully");
      fetchRequirements();
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to delete record");
    }
  };

  const handleEdit = (item) => {
    setEditModel(item);
  };

const handleDeliveryStatus = async (item) => {
  const statusFlow = {
    PENDING: "ONHOLD",
    ONHOLD: "DISPATCH",
    DISPATCH: "ONHOLD",
  };

  const currentStatus =
    item.deliveryStatus?.toUpperCase() || "PENDING";
  const newStatus = statusFlow[currentStatus];

  try {
    await api.put(`/requirements/${item._id}`, {
      deliveryStatus: newStatus,
    });

    setRequirements((prev) =>
      prev.map((req) =>
        req._id === item._id
          ? { ...req, deliveryStatus: newStatus }
          : req
      )
    );
  } catch (error) {
    console.error("Delivery status update failed:", error.response?.data || error);
    toast.error(
      error.response?.data?.message ||
        error.response?.data?.error ||
        "Delivery status update failed"
    );
  }
};


  const approvalRequest = async (item) => {
    const newStatus =
      item.status?.toUpperCase() === "APPROVED" ? "UNAPPROVED" : "APPROVED";

    try {
      await api.put(`/requirements/${item._id}`, {
        status: newStatus,
      });

      setRequirements((prev) =>
        prev.map((req) =>
          req._id === item._id ? { ...req, status: newStatus } : req
        )
      );
      toast.success(`Marked as ${newStatus.toLowerCase()}`);
    } catch (error) {
      console.error(
        "Approval update failed:",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Approval update failed"
      );
    }
  };

  const handleFormSuccess = () => {
    setShowModel(false);
    setEditModel(null);
    fetchRequirements();
  };

  // SEARCH, DATE, AND SITE FILTER
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return requirements.filter((req) => {
      const searchText = `${req.itemName || ""} ${req.amount || ""}`.toLowerCase();
      const matchesSearch = !query || searchText.includes(query);

      const matchesDate =
        !selectedDate || req.requirementDate?.slice(0, 10) === selectedDate;

      const matchesSite =
        !selectedSites ||
        (Array.isArray(req.sites)
          ? req.sites.some((site) => getSiteName(site) === selectedSites)
          : getSiteName(req.sites) === selectedSites);

      return matchesSearch && matchesDate && matchesSite;
    });
  }, [requirements, search, selectedDate, selectedSites]);

  // DASHBOARD STATS
  const stats = useMemo(() => {
    const total = requirements.length;
    const approved = requirements.filter((i) => i.status === "APPROVED").length;
    const unapproved = requirements.filter(
      (i) => i.status === "UNAPPROVED"
    ).length;
    const pending = requirements.filter(
      (i) => i.newStatus === "PENDING"
    ).length;
    const onHold = requirements.filter((i) => i.newStatus === "ONHOLD").length;
    const dispatch = requirements.filter(
      (i) => i.newStatus === "DISPATCH"
    ).length;

    const approvalRate = total > 0 ? Math.round((approved / total) * 100) : 0;

    return {
      total,
      approved,
      unapproved,
      pending,
      onHold,
      dispatch,
      approvalRate,
    };
  }, [requirements]);

  const siteOptions = useMemo(() => {
    const names = sites.map(getSiteName).filter(Boolean);
    return [...new Set(names)];
  }, [sites]);

  const hasActiveFilters = Boolean(search || selectedDate || selectedSites);

  const clearFilters = () => {
    setSearch("");
    setSelectedDate("");
    setSelectedSites("");
  };

  if (loading) {
    return <Loading />;
  }

  const statCards = [
    {
      title: "Total Requirements",
      value: stats.total,
      icon: ClipboardList,
      description: "All registered requirements",
      theme: {
        glow: "bg-blue-400",
        dot: "bg-blue-500",
        iconBg: "bg-blue-50",
        iconBorder: "border-blue-100",
        text: "text-blue-600",
        badge: "bg-blue-50 text-blue-700",
        bar: "from-blue-500 to-indigo-500",
      },
    },
    {
      title: "Approved Requirements",
      value: stats.approved,
      icon: CheckCircle,
      description: "Currently approved requirements",
      theme: {
        glow: "bg-emerald-400",
        dot: "bg-emerald-500",
        iconBg: "bg-emerald-50",
        iconBorder: "border-emerald-100",
        text: "text-emerald-600",
        badge: "bg-emerald-50 text-emerald-700",
        bar: "from-emerald-500 to-teal-500",
      },
    },
    {
      title: "Rejected Requirements",
      value: stats.unapproved,
      icon: XCircle,
      description: "Currently rejected requirements",
      theme: {
        glow: "bg-rose-400",
        dot: "bg-rose-500",
        iconBg: "bg-rose-50",
        iconBorder: "border-rose-100",
        text: "text-rose-600",
        badge: "bg-rose-50 text-rose-700",
        bar: "from-rose-500 to-pink-500",
      },
    },
    {
      title: "Pending Requirements",
      value: stats.pending,
      icon: Clock,
      description: "Awaiting approval or processing",
      theme: {
        glow: "bg-amber-400",
        dot: "bg-amber-500",
        iconBg: "bg-amber-50",
        iconBorder: "border-amber-100",
        text: "text-amber-600",
        badge: "bg-amber-50 text-amber-700",
        bar: "from-amber-500 to-yellow-500",
      },
    },
    {
      title: "On Hold Requirements",
      value: stats.onHold,
      icon: PauseCircle,
      description: "Currently paused requirements",
      theme: {
        glow: "bg-orange-400",
        dot: "bg-orange-500",
        iconBg: "bg-orange-50",
        iconBorder: "border-orange-100",
        text: "text-orange-600",
        badge: "bg-orange-50 text-orange-700",
        bar: "from-orange-500 to-amber-500",
      },
    },
    {
      title: "Dispatch Requirements",
      value: stats.dispatch,
      icon: Truck,
      description: "Requirements ready for dispatch",
      theme: {
        glow: "bg-violet-400",
        dot: "bg-violet-500",
        iconBg: "bg-violet-50",
        iconBorder: "border-violet-100",
        text: "text-violet-600",
        badge: "bg-violet-50 text-violet-700",
        bar: "from-violet-500 to-indigo-500",
      },
    },
  ];

  return (
    <div className="min-h-screen space-y-6 bg-slate-50/60 pb-12">
      <AnimationStyles />

      {/* PAGE HEADER */}
      <div className="req-enter relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 px-6 py-8 shadow-xl sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_55%)]" />
        <div className="req-float-slow pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div
          style={{ animationDelay: "2s" }}
          className="req-float-slow pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-blue-100 backdrop-blur-md">
                <BriefcaseBusiness size={14} />
                Requirement Management
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {stats.approvalRate}% Approval Rate
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {isAdmin
                ? "Admin Requirements Management"
                : "Supervisor Requirements Management"}
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
              {isAdmin
                ? "Review, approve, and track material & site requirements across your supervisors."
                : "Create, monitor, and manage your site requirements in real time."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fetchRequirements(true)}
              disabled={refreshing}
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 active:scale-95 disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={`transition-transform duration-500 ${
                  refreshing ? "animate-spin" : "group-hover:rotate-180"
                }`}
              />
              Refresh
            </button>

            {!isAdmin && (
              <button
                type="button"
                onClick={() => setShowModel(true)}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-950 shadow-lg shadow-blue-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl active:scale-95"
              >
                {/* Light sheen sweep */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-blue-200/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <PlusIcon
                  size={18}
                  className="relative transition-transform duration-300 group-hover:rotate-90"
                />
                <span className="relative">Add Requirement</span>
                <ArrowUpRight
                  size={16}
                  className="relative text-blue-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card, index) => (
          <StatCard
            key={card.title}
            index={index}
            title={card.title}
            value={card.value}
            total={stats.total}
            icon={card.icon}
            theme={card.theme}
            description={card.description}
          />
        ))}
      </div>

      {/* SEARCH & FILTERS TOOLBAR */}
      <div
        style={{ animationDelay: "460ms" }}
        className="req-enter rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {/* Search Input */}
            <div className="relative">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by item name or amount..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-9 text-sm text-slate-700 placeholder-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="req-pop-in absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200/60 hover:text-slate-600"
                >
                  <XIcon size={14} />
                </button>
              )}
            </div>

            {/* Site Filter */}
            <div className="relative">
              <MapPin
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={selectedSites}
                onChange={(e) => setSelectedSites(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-8 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="">All Sites</option>
                {siteOptions.map((siteName) => (
                  <option key={siteName} value={siteName}>
                    {siteName}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Filter */}
            <div className="relative">
              <Calendar
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
            <span className="text-xs font-medium text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800 tabular-nums">
                {filtered.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800 tabular-nums">
                {requirements.length}
              </span>
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="req-pop-in inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95"
              >
                <RotateCcw size={13} />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* TABLE OR EMPTY STATE */}
      {filtered.length === 0 ? (
        <div
          style={{ animationDelay: "520ms" }}
          className="req-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm"
        >
          <div className="req-float-gentle flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shadow-inner">
            <Inbox size={30} />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-800">
            {hasActiveFilters
              ? "No matching requirements found"
              : "No requirements added yet"}
          </h3>
          <p className="mt-1.5 max-w-sm text-sm text-slate-500">
            {hasActiveFilters
              ? "Try adjusting your search query, site filter, or selected date to see more results."
              : isAdmin
              ? "Requirements submitted by your supervisors will appear here."
              : "Get started by creating your first requirement for a site."}
          </p>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-95"
            >
              <RotateCcw size={15} />
              Clear all filters
            </button>
          ) : (
            !isAdmin && (
              <button
                type="button"
                onClick={() => setShowModel(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
              >
                <PlusIcon size={16} />
                Add Requirement
              </button>
            )
          )}
        </div>
      ) : (
        <div
          style={{ animationDelay: "520ms" }}
          className="req-enter overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
        >
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-800">
              Requirements List
            </h2>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 tabular-nums">
              {filtered.length} {filtered.length === 1 ? "item" : "items"}
            </span>
          </div>

          <RequirementTable
            requirements={filtered}
            onStatusChange={approvalRequest}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onCancel={() => {
              setEditModel(null);
              fetchRequirements();
            }}
            onDeliveryStatus={handleDeliveryStatus}
          />
        </div>
      )}

      {/* ADD MODAL */}
      {showModel && (
        <ModalShell
          title="Add Requirement"
          subtitle="Fill in the details below to submit a new requirement."
          icon={PlusIcon}
          onClose={() => setShowModel(false)}
        >
          <RequirementForm
            onSuccess={handleFormSuccess}
            onCancel={() => setShowModel(false)}
            requirements={requirements}
            sites={sites}
          />
        </ModalShell>
      )}

      {/* EDIT MODAL */}
      {editModel && (
        <ModalShell
          title="Edit Requirement"
          subtitle="Easily update, refine, or modify existing requirement details."
          icon={Pencil}
          onClose={() => setEditModel(null)}
        >
          <RequirementForm
            key={editModel?._id || "edit-requirement"}
            onEdit={handleEdit}
            onCancel={() => setEditModel(null)}
            onSuccess={handleFormSuccess}
            initialData={editModel}
            sites={sites}
          />
        </ModalShell>
      )}
    </div>
  );
};

export default Requirements;