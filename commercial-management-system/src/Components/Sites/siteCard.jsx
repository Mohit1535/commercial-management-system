import {
    Building2,
    MapPin,
    MapPinned,
    Pencil,
    Power,
    Trash,
    Loader2
} from "lucide-react";

const SiteCard = ({
    site,
    onEdit,
    onDelete,
    onStatusChange,
    deleting,
    updatingStatus
}) => {

    const isActive = site.status?.toUpperCase() === "ACTIVE";

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* TOP SECTION */}
            <div className="flex items-start justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">

                    {/* ICON */}
                    <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                            isActive
                                ? "bg-blue-50 text-blue-600"
                                : "bg-slate-100 text-slate-500"
                        }`}
                    >
                        <Building2 size={22} />
                    </div>

                    {/* SITE NAME */}
                    <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-slate-800">
                            {site.siteName}
                        </h3>

                        <p className="mt-1 text-xs text-slate-400">
                            Site ID: {site._id?.slice(-6) || "N/A"}
                        </p>
                    </div>

                </div>

                {/* STATUS BADGE */}
                <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                    }`}
                >
                    {isActive ? "Active" : "Inactive"}
                </span>

            </div>


            {/* ADDRESS */}
            <div className="mt-5 flex items-start gap-2 text-sm text-slate-500">

                <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-blue-500"
                />

                <p className="line-clamp-2">
                    {site.siteAddress || "Address not provided"}
                </p>

            </div>


            {/* DESCRIPTION */}
            <div className="mt-3 flex items-start gap-2 text-sm text-slate-500">

                <MapPinned
                    size={17}
                    className="mt-0.5 shrink-0 text-indigo-500"
                />

                <p className="line-clamp-2">
                    {site.description || "No description available"}
                </p>

            </div>


            {/* CREATED DATE */}
            <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400">
                Created:{" "}
                {site.createdAt
                    ? new Date(site.createdAt).toLocaleDateString("en-IN")
                    : "N/A"}
            </div>


            {/* ACTION BUTTONS */}
            <div className="mt-4 grid grid-cols-3 gap-2">

                {/* ACTIVATE / DEACTIVATE */}
                <button
                    onClick={() => onStatusChange(site)}
                    disabled={updatingStatus}
                    className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        isActive
                            ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                            : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    }`}
                >
                    {updatingStatus ? (
                        <Loader2 size={14} className="animate-spin" />
                    ) : (
                        <Power size={14} />
                    )}

                    {updatingStatus
                        ? "Updating..."
                        : isActive
                            ? "Deactivate"
                            : "Activate"}
                </button>


                {/* EDIT */}
                <button
                    onClick={() => onEdit(site)}
                    disabled={deleting || updatingStatus}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Pencil size={14} />
                    Edit
                </button>


                {/* DELETE */}
                <button
                    onClick={() => onDelete(site)}
                    disabled={deleting || updatingStatus}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {deleting ? (
                        <Loader2 size={14} className="animate-spin" />
                    ) : (
                        <Trash size={14} />
                    )}

                    {deleting ? "Deleting..." : "Delete"}
                </button>

            </div>

        </div>
    );
};

export default SiteCard;    