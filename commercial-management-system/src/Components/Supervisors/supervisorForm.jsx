import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  User,
  Phone,
  MapPin,
  ShieldCheck,
  Lock,
  X,
  Save,
  Plus,
  UserRound,
} from "lucide-react";
import api from "../../axios/api.js";

const SupervisorForm = ({
  onSuccess,
  onCancel,
  initialData,
  sites = [],
}) => {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNo: "",
    sites: [],
    userName: "",
    password: "",
  });

  const isEditMode = !!initialData;

  // Load existing data
  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        contactNo: initialData.contactNo || "",
        sites: Array.isArray(initialData.sites)
          ? initialData.sites
          : initialData.sites
            ? [initialData.sites]
            : [],
        userName: initialData.userName || "",
        password: "",
      });
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        contactNo: "",
        sites: [],
        userName: "",
        password: "",
      });
    }
  }, [initialData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle site selection
  const handleSiteChange = (siteName) => {
    setFormData((prev) => ({
      ...prev,
      sites: prev.sites.includes(siteName)
        ? prev.sites.filter((site) => site !== siteName)
        : [...prev.sites, siteName],
    }));
  };

  // Remove selected site
  const removeSite = (siteName) => {
    setFormData((prev) => ({
      ...prev,
      sites: prev.sites.filter((site) => site !== siteName),
    }));
  };

  // Submit form
const handleSubmit = async (e) => {
  e.preventDefault();



  // if (formData.sites.length === 0) {
  //   toast.error("Please select at least one site");
  //   return;
  // }



  try {
    const payload = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      userName: formData.userName.trim(),
      contactNo: formData.contactNo.trim(),
      sites: formData.sites,
    };

    // Password is not required while editing
    if (isEditMode && !payload.password) {
      delete payload.password;
    }

    const url = isEditMode
      ? `/supervisors/${initialData._id}`
      : "/supervisors";

    const method = isEditMode ? "put" : "post";

    const res = await api[method](url, payload);

    toast.success(
      isEditMode
        ? "Supervisor updated successfully"
        : "Supervisor created successfully"
    );

    onSuccess?.(res.data);
  } catch (error) {
    console.error("Supervisor Submit Error:", error);

    toast.error(
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Something went wrong"
    );
  } 
};

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">

      <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-300">

        {/* HEADER */}

        <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 px-7 py-6">

          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-28 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white shadow-inner backdrop-blur-md">

                {isEditMode ? (
                  <UserRound size={25} />
                ) : (
                  <Plus size={27} />
                )}

              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide text-white">
                  {isEditMode ? "Update Supervisor" : "Add New Supervisor"}
                </h2>

                <p className="mt-1 text-sm text-blue-100">
                  {isEditMode
                    ? "Update supervisor information and assignments"
                    : "Create a new supervisor account"}
                </p>
              </div>

            </div>

            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg p-2 text-white/80 transition hover:bg-white/20 hover:text-white"
            >
              <X size={22} />
            </button>

          </div>
        </div>


        {/* FORM */}

        <form onSubmit={handleSubmit} className="space-y-6 p-7">

          {/* PERSONAL INFORMATION */}

          <div>

            <div className="mb-4 flex items-center gap-2">

              <User size={18} className="text-blue-600" />

              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Personal Information
              </h3>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* First Name */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  First Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>


              {/* Last Name */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Last Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>


              {/* Contact */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Contact Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="tel"
                    name="contactNo"
                    placeholder="Enter contact number"
                    value={formData.contactNo}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>


              {/* Username */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Username
                </label>

                <div className="relative">
                  <ShieldCheck
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="userName"
                    placeholder="Enter username"
                    value={formData.userName}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

            </div>
          </div>


          {/* SITE ASSIGNMENT */}

          <div>

            <div className="mb-4 flex items-center justify-between">

              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-blue-600" />

                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Site Assignment
                </h3>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                {formData.sites.length} Selected
              </span>

            </div>


            {/* Selected Sites */}

            {formData.sites.length > 0 && (

              <div className="mb-3 flex flex-wrap gap-2">

                {formData.sites.map((site) => (

                  <span
                    key={site}
                    className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                  >
                    {site}

                    <button
                      type="button"
                      onClick={() => removeSite(site)}
                      className="rounded-full hover:text-red-500"
                    >
                      <X size={14} />
                    </button>

                  </span>

                ))}

              </div>

            )}


            {/* Available Sites */}

            <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3">

              {sites.length > 0 ? (

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                  {sites.map((siteName) => (

                    <label
                      key={siteName}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all duration-200 ${
                        formData.sites.includes(siteName)
                          ? "border-blue-300 bg-blue-50"
                          : "border-transparent bg-white hover:border-slate-200 hover:bg-slate-100"
                      }`}
                    >

                      <input
                        type="checkbox"
                        checked={formData.sites.includes(siteName)}
                        onChange={() => handleSiteChange(siteName)}
                        className="h-4 w-4 accent-blue-600"
                      />

                      <span className="text-sm font-medium text-slate-700">
                        {siteName}
                      </span>

                    </label>

                  ))}

                </div>

              ) : (

                <p className="py-5 text-center text-sm text-slate-400">
                  No sites available
                </p>

              )}

            </div>

            <p className="mt-2 text-xs text-slate-400">
              Select one or multiple sites for this supervisor.
            </p>

          </div>


          {/* SECURITY INFORMATION */}

          <div>

            <div className="mb-4 flex items-center gap-2">

              <Lock size={18} className="text-blue-600" />

              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Account Security
              </h3>

            </div>

            <div>

              <label className="mb-2 block text-sm font-semibold text-slate-600">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  name="password"
                  placeholder={
                    isEditMode
                      ? "Enter new password (optional)"
                      : "Create password"
                  }
                  value={formData.password}
                  onChange={handleChange}
                  required={!isEditMode}
                  className={inputStyle}
                />
              </div>

              {isEditMode && (
                <p className="mt-2 text-xs text-slate-400">
                  Leave blank if you don't want to change the password.
                </p>
              )}

            </div>

          </div>


          {/* FOOTER BUTTONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0"
            >

              {isEditMode ? (
                <Save size={18} />
              ) : (
                <Plus size={19} />
              )}

              {isEditMode ? "Update Supervisor" : "Create Supervisor"}

            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default SupervisorForm;