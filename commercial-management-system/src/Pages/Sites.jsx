import React, {
    useState,
    useMemo,
    useCallback,
    useEffect,
} from "react";

import {
    BriefcaseBusiness,
    Plus,
    ArrowUpRight,
    MapPin,
    MapPinned,
    Search,
    X,
    SlidersHorizontal,
    Building2,
    RefreshCw,
} from "lucide-react";

import toast from "react-hot-toast";
import SiteForm from "../Components/Sites/siteForm";
import SiteCard from "../Components/Sites/siteCard";
import api from "../axios/api";
import Loading from "../Components/Loading";

// =====================================================
// STAT CARD
// =====================================================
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

// =====================================================
// MAIN SITES COMPONENT
// =====================================================
const Sites = () => {

    const [sites, setSites] = useState([]);

    const [showModel, setShowModel] = useState(false);
    const [editSite, setEditSite] = useState(null);

    const [search, setSearch] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");

    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [updatingStatusId, setUpdatingStatusId] = useState(null);

    // =================================================
    // FETCH SITES
    // =================================================
    const fetchSites = useCallback(async () => {
        try {
            
setLoading(true)
            const response = await api.get("/sites");

            const siteData =
                response.data.sites ||
                response.data.site ||
                response.data;

            setSites(Array.isArray(siteData) ? siteData : []);

        } catch (error) {
            console.error("Fetch Sites Error:", error);

            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to fetch sites"
            );

        } finally {
            setLoading(false);
        }
    }, []);

    // =================================================
    // FILTER SITES
    // =================================================
    const filtered = useMemo(() => {

        return sites.filter((site) => {

            const matchesSearch = (site.siteName || "")
                .toLowerCase()
                .includes(search.trim().toLowerCase());

            const matchesStatus = selectedStatus
                ? site.status?.toUpperCase() === selectedStatus
                : true;

            return matchesSearch && matchesStatus;

        });

    }, [sites, search, selectedStatus]);

    // =================================================
    // DASHBOARD DATA
    // =================================================
    const dashboardData = useMemo(() => {

        const total = sites.length;

        const activeSites = sites.filter(
            (site) => site.status?.toUpperCase() === "ACTIVE"
        ).length;

        const inactiveSites = sites.filter(
            (site) => site.status?.toUpperCase() === "INACTIVE"
        ).length;

        return {
            total,
            activeSites,
            inactiveSites,
        };

    }, [sites]);

    // =================================================
    // DELETE SITE
    // =================================================
    const handleDelete = async (site) => {

        if (!site?._id) {
            toast.error("Invalid site");
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete "${site.siteName}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(site._id);

            await api.delete(`/sites/${site._id}`);

            setSites((prev) =>
                prev.filter((item) => item._id !== site._id)
            );

            toast.success("Site deleted successfully");

        } catch (error) {
            console.error("Delete Site Error:", error);

            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to delete site"
            );

        } finally {
            setDeletingId(null);
        }
    };

    // =================================================
    // CHANGE SITE STATUS
    // =================================================
    const handleStatusChange = async (site) => {

        if (!site?._id) {
            toast.error("Invalid site");
            return;
        }

        const newStatus =
            site.status?.toUpperCase() === "ACTIVE"
                ? "INACTIVE"
                : "ACTIVE";

        try {
            setUpdatingStatusId(site._id);

            const response = await api.patch(
                `/sites/${site._id}/status`,
                {
                    status: newStatus,
                }
            );

            const updatedSite = response.data.site;

            setSites((prev) =>
                prev.map((item) =>
                    item._id === site._id
                        ? { ...item, status: updatedSite.status }
                        : item
                )
            );

            toast.success(
                `Site ${newStatus.toLowerCase()} successfully`
            );

        } catch (error) {
            console.error("Status Change Error:", error);

            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to update status"
            );

        } finally {
            setUpdatingStatusId(null);
        }
    };

    // =================================================
    // FORM SUCCESS
    // =================================================
    const handleFormSuccess = () => {
        setShowModel(false);
        setEditSite(null);
        fetchSites();
    };

    // =================================================
    // OPEN ADD MODAL
    // =================================================
    const handleAddSite = () => {
        setEditSite(null);
        setShowModel(true);
    };

    // =================================================
    
    // OPEN EDIT MODAL
    // =================================================
    const handleEditSite = (site) => {
        setEditSite(site);
        setShowModel(true);
    };

    // =================================================
    // CLOSE MODAL
    // =================================================
    const closeModal = () => {
        setShowModel(false);
        setEditSite(null);
    };

    // =================================================
    // INITIAL FETCH
    // =================================================


   useEffect(()=>{
    fetchSites()

  },[fetchSites])


      if(loading) return <Loading/>
    // =================================================
    // UI
    // =================================================
    return (
        <div className="min-h-screen animate-fade-in space-y-7 pb-10">

            {/* ========================================= */}
            {/* PAGE HEADER */}
            {/* ========================================= */}

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 px-6 py-8 shadow-xl sm:px-8">

                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

                <div className="absolute -bottom-24 right-1/3 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                    <div>

                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-md">
                            <BriefcaseBusiness size={14} />
                            Site Management
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            SUNdigo Site Management
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
                            Manage, monitor and organize all your project sites in one place.
                        </p>

                    </div>

                    <button
                        onClick={handleAddSite}
                        className="group flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-blue-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl active:scale-95"
                    >
                        <Plus
                            size={19}
                            className="transition-transform duration-300 group-hover:rotate-90"
                        />
                        Add Site
                        <ArrowUpRight size={16} />
                    </button>

                </div>

            </div>

            {/* ========================================= */}
            {/* STATISTICS */}
            {/* ========================================= */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <StatCard
                    title="Total Sites"
                    value={dashboardData.total}
                    icon={MapPin}
                    color={{
                        bg: "bg-blue-400",
                        iconBg: "bg-blue-50",
                        text: "text-blue-600",
                    }}
                    description="All registered sites"
                />

                <StatCard
                    title="Active Sites"
                    value={dashboardData.activeSites}
                    icon={MapPinned}
                    color={{
                        bg: "bg-emerald-400",
                        iconBg: "bg-emerald-50",
                        text: "text-emerald-600",
                    }}
                    description="Currently active sites"
                />

                <StatCard
                    title="Inactive Sites"
                    value={dashboardData.inactiveSites}
                    icon={MapPin}
                    color={{
                        bg: "bg-rose-400",
                        iconBg: "bg-rose-50",
                        text: "text-rose-600",
                    }}
                    description="Currently inactive sites"
                />

            </div>

            {/* ========================================= */}
            {/* SITES SECTION */}
            {/* ========================================= */}

            <div className="space-y-5">

                {/* SECTION HEADING */}

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-slate-800">
                            Your Sites
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            View and manage all your registered sites.
                        </p>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                        <MapPin size={14} />
                        {filtered.length} Sites Found
                    </div>

                </div>

                {/* ===================================== */}
                {/* SEARCH AND FILTER */}
                {/* ===================================== */}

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
                                placeholder="Search by site name..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            />

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                                >
                                    <X size={17} />
                                </button>
                            )}

                        </div>

                        {/* STATUS FILTER */}

                        <div className="relative md:w-56">

                            <SlidersHorizontal
                                size={17}
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            >
                                <option value="">All Status</option>
                                <option value="ACTIVE">Active</option>
                                <option value="INACTIVE">Inactive</option>
                            </select>

                        </div>

                        {/* REFRESH */}

                        <button
                            onClick={fetchSites}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition-all hover:bg-slate-100 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>

                        {/* RESET FILTER */}

                        {(search || selectedStatus) && (
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setSelectedStatus("");
                                }}
                                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            >
                                Reset
                            </button>
                        )}

                    </div>

                </div>

                {/* ===================================== */}
                {/* LOADING */}
                {/* ===================================== */}

                {loading ? (

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                            >
                                <div className="mb-5 flex items-center gap-3">
                                    <div className="h-14 w-14 rounded-xl bg-slate-200" />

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

                    /* ================================= */
                    /* EMPTY STATE */
                    /* ================================= */

                    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center shadow-sm">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-500">
                            {search || selectedStatus ? (
                                <Search size={34} />
                            ) : (
                                <Building2 size={34} />
                            )}
                        </div>

                        <h3 className="mt-5 text-lg font-bold text-slate-800">
                            {search || selectedStatus
                                ? "No Sites Found"
                                : "No Sites Yet"}
                        </h3>

                        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                            {search || selectedStatus
                                ? "Try changing your search keyword or status filter."
                                : "Start by adding your first site to the system."}
                        </p>

                        {(search || selectedStatus) ? (

                            <button
                                onClick={() => {
                                    setSearch("");
                                    setSelectedStatus("");
                                }}
                                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Clear Filters
                            </button>

                        ) : (

                            <button
                                onClick={handleAddSite}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg"
                            >
                                <Plus size={17} />
                                Add First Site
                            </button>

                        )}

                    </div>

                ) : (

                    /* ================================= */
                    /* SITE CARDS */
                    /* ================================= */

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {filtered.map((site) => (
                            <SiteCard
                                key={site._id}
                                site={site}
                                onEdit={handleEditSite}
                                onDelete={handleDelete}
                                onStatusChange={handleStatusChange}
                                deleting={deletingId === site._id}
                                updatingStatus={updatingStatusId === site._id}
                            />
                        ))}

                    </div>

                )}

            </div>

            {/* ========================================= */}
            {/* ADD / EDIT MODAL */}
            {/* ========================================= */}

            {showModel && (

                <div
                    className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center"
                    onClick={closeModal}
                >

                    <div
                        className="my-4 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-in"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}

                        <div className="relative overflow-hidden bg-gradient-to-r from-blue-950 to-indigo-800 px-6 py-6 sm:px-8">

                            <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                            <div className="relative flex items-center justify-between">

                                <div>

                                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-200">
                                        <Plus size={14} />
                                        SITE MANAGEMENT
                                    </div>

                                    <h2 className="text-2xl font-bold text-white">
                                        {editSite ? "Edit Site" : "Add New Site"}
                                    </h2>

                                    <p className="mt-1 text-sm text-blue-100/70">
                                        {editSite
                                            ? "Update site information."
                                            : "Enter the details to register a new site."}
                                    </p>

                                </div>

                                <button
                                    onClick={closeModal}
                                    className="rounded-xl bg-white/10 p-2.5 text-white transition hover:rotate-90 hover:bg-white/20"
                                >
                                    <X size={20} />
                                </button>

                            </div>

                        </div>

                        {/* MODAL BODY */}

                        <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-8">

                            <SiteForm
                                key={editSite?._id || "new-site"}
                                initialData={editSite}
                                onSuccess={handleFormSuccess}
                                onCancel={closeModal}
                            />

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Sites;