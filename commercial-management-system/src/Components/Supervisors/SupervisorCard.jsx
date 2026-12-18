import React from "react";
import {
  BookOpen,
  Users,
  Phone,
  MapPin,
  ShieldCheck,
  Pencil,
  Trash2,
} from "lucide-react";
import api from "../../axios/api";
import toast from "react-hot-toast";

const SupervisorCard = ({ supervisor, onEdit, onDelete, onStatusChange }) => {
  // Status
  const isActive = supervisor?.status?.toUpperCase()=== "ACTIVE";

  // Name
  const fullName =supervisor.firstName || "Unknown Supervisor";

  // Initials
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Sites (handles array or string)
  const sites = Array.isArray(supervisor?.sites)
    ? supervisor.sites.join(", ")
    : supervisor?.sites || "N/A";

const handleDelete=async(e)=>{
  e.preventDefault();
  try{
if(!window.confirm("Are you sure want to delete the supervisor records")){
return;
}
await api.delete(`/supervisors/${supervisor._id}`);

if(onDelete){
onDelete()
toast.success("Supervisor deleted successfully");
}

}
  catch(error){
    console.error(
      "Delete Student Error:",
      error.response?.data || error.message
    );

    toast.error("Failed to delete student");
  }
  }



  return (
    <div className="group relative w-full overflow-hidden rounded-3xl border border-slate-100 bg-white/80 p-0.5 shadow-xl shadow-indigo-500/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/15">

      <div className="overflow-hidden rounded-[22px] bg-white">

        {/* HEADER */}
        <div
          className={`relative h-28 w-full overflow-hidden transition-colors duration-500 ${
            isActive
              ? "bg-gradient-to-tr from-indigo-700 via-violet-600 to-indigo-500"
              : "bg-gradient-to-tr from-slate-700 via-slate-600 to-slate-500"
          }`}
        >
          {/* Decorative Glow */}
          <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl transition-all duration-700 group-hover:scale-125" />

          <div className="absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-pink-500/20 blur-2xl transition-all duration-700 group-hover:scale-125" />

          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:12px_12px] opacity-30" />

          {/* Status Badge */}
          <div className="absolute right-3.5 top-3.5 z-10">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                isActive
                  ? "border-emerald-300/30 bg-emerald-500/20 text-emerald-100"
                  : "border-slate-300/30 bg-black/20 text-slate-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive
                    ? "bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    : "bg-slate-400"
                }`}
              />

              {isActive ? "Active Supervisor" : "Inactive"}
            </span>
          </div>

          {/* Header Tag */}
          <div className="absolute bottom-3 left-24 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-md">
              <BookOpen size={10} className="text-indigo-200" />
              Supervisor Portal
            </span>
          </div>
        </div>

        {/* AVATAR & NAME */}
        <div className="relative px-5 pt-0">
          <div className="absolute -top-10 left-5">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-1.5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-105">
              <div
                className={`flex h-full w-full items-center justify-center rounded-xl ${
                  isActive
                    ? "bg-gradient-to-br from-indigo-50 via-violet-50 to-pink-50"
                    : "bg-slate-100"
                }`}
              >
                <span
                  className={`text-2xl font-black tracking-wider ${
                    isActive
                      ? "bg-gradient-to-br from-indigo-600 to-violet-600 bg-clip-text text-transparent"
                      : "text-slate-400"
                  }`}
                >
                  {initials || "S"}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-12">
            <h3
              className="truncate text-lg font-bold tracking-tight text-slate-800"
            title={supervisor.firstName}
            >
              {supervisor.firstName}
            </h3>
          </div>
        </div>

        {/* BODY */}
        <div className="space-y-3.5 px-5 py-4">

          {/* Username */}
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-2.5 transition-colors hover:bg-slate-50">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Users size={15} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium text-slate-400">Username</p>
              <p className="truncate text-xs font-bold text-slate-700">
                {supervisor?.userName || "N/A"}
              </p>
            </div>
          </div>

          {/* Contact */}
          {supervisor?.contactNo && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 px-3 py-2">
              <Phone size={13} className="shrink-0 text-emerald-600" />
              <span className="truncate text-xs font-semibold text-emerald-950">
                {supervisor.contactNo}
              </span>
            </div>
          )}

          {/* Sites */}

          {supervisor?.sites && (
      <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2">
            <MapPin size={13} className="mt-0.5 shrink-0 text-blue-600" />

            <span className="text-xs font-semibold text-blue-950 break-words">
              {supervisor?.sites || "N/A"}
            </span>
          </div>
          )}
          
    

          {/* ACTIONS */}
          <div className="flex items-center gap-2 pt-2">

            {/* STATUS */}
        <button
  type="button"
  onClick={() => onStatusChange?.(supervisor)}
  className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all duration-200 ${
    isActive
      ? "bg-emerald-50 text-emerald-600 hover:bg-rose-600 hover:text-white"
      : "bg-slate-100 text-slate-500 hover:bg-emerald-600 hover:text-white"
  }`}
>
  <ShieldCheck size={13} />
  {isActive ? "Deactivate" : "Activate"}
</button>

            {/* EDIT */}
            <button
              type="button"
              onClick={() => onEdit?.(supervisor)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
            >
              <Pencil size={13} />
              Edit
            </button>

            {/* DELETE */}
            <button
              type="button"
              onClick={handleDelete}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-100 bg-rose-50 text-rose-600 transition-all duration-200 hover:bg-rose-600 hover:text-white hover:shadow-lg hover:shadow-rose-500/20 active:scale-95"
              title="Delete Record"
            >
              <Trash2 size={14} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SupervisorCard;