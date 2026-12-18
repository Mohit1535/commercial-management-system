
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
} from "lucide-react";

import api from "../../axios/api.js";

// Convert site objects into site names
const getSiteName = (site) => {
  if (typeof site === "string") {
    return site;
  }

  return site?.siteName || "";
};

const SupervisorForm = ({
  onSuccess,
  onCancel,
  initialData,
  sites = [],
}) => {

  // Initial form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNo: "",
    sites: [],
    status: "Active",
    userName: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const isEditMode = !!initialData;

  // Load existing supervisor data
  useEffect(() => {

    if (initialData) {

      setFormData({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        contactNo: initialData.contactNo || "",

        sites: Array.isArray(initialData.sites)
          ? initialData.sites.map(getSiteName).filter(Boolean)
          : initialData.sites
            ? [getSiteName(initialData.sites)].filter(Boolean)
            : [],

        status: initialData.status || "Active",
        userName: initialData.userName || "",
        password: "",
      });

    } else {

      setFormData({
        firstName: "",
        lastName: "",
        contactNo: "",
        sites: [],
        status: "Active",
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

      sites: prev.sites.filter(
        (site) => site !== siteName
      ),

    }));

  };

  // Submit form
  const handleSubmit = async (e) => {

    e.preventDefault();

    // Validation
    if (!formData.firstName.trim()) {
      toast.error("First name is required");
      return;
    }

    if (!formData.lastName.trim()) {
      toast.error("Last name is required");
      return;
    }

    if (!formData.contactNo.trim()) {
      toast.error("Contact number is required");
      return;
    }

    if (!formData.userName.trim()) {
      toast.error("Username is required");
      return;
    }

    if (formData.sites.length === 0) {
      toast.error("Please select at least one site");
      return;
    }

    if (!isEditMode && !formData.password.trim()) {
      toast.error("Password is required");
      return;
    }

    setSubmitting(true);

    try {

      // Prepare payload
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        contactNo: formData.contactNo.trim(),
        userName: formData.userName.trim(),
        sites: formData.sites,
        status: formData.status,
      };

      // Password handling
      if (!isEditMode || formData.password.trim()) {
        payload.password = formData.password;
      }

      // API URL
      const url = isEditMode
        ? `/supervisors/${initialData._id}`
        : "/supervisors";

      // API method
      const method = isEditMode ? "put" : "post";

      const res = await api[method](url, payload);

      toast.success(
        isEditMode
          ? "Supervisor updated successfully"
          : "Supervisor created successfully"
      );

      onSuccess?.(res.data);

    } catch (error) {

      console.error(
        "Supervisor Submit Error:",
        error.response?.data || error.message
      );

      toast.error(
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Something went wrong"
      );

    } finally {

      setSubmitting(false);

    }

  };

  // Common input styling
  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  return (

    <div className="w-full">

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* PERSONAL INFORMATION */}

        <div>

          <div className="mb-4 flex items-center gap-2">

            <User size={18} className="text-blue-600" />

            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Personal Information
            </h3>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* FIRST NAME */}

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

            {/* LAST NAME */}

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

            {/* CONTACT NUMBER */}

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

            {/* USERNAME */}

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

          {/* SELECTED SITES */}

          {formData.sites.length > 0 && (

            <div className="mb-3 flex flex-wrap gap-2">

              {formData.sites.map((siteName) => (

                <span
                  key={siteName}
                  className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                >

                  {siteName}

                  <button
                    type="button"
                    onClick={() => removeSite(siteName)}
                    className="rounded-full hover:text-red-500"
                  >
                    <X size={14} />
                  </button>

                </span>

              ))}

            </div>

          )}

          {/* AVAILABLE SITES */}

          <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3">

            {sites.length > 0 ? (

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                {sites.map((site) => {

                  const siteName = getSiteName(site);

                  if (!siteName) return null;

                  const isSelected = formData.sites.includes(siteName);

                  return (

                    <label
                      key={typeof site === "string" ? site : site._id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all duration-200 ${
                        isSelected
                          ? "border-blue-300 bg-blue-50"
                          : "border-transparent bg-white hover:border-slate-200 hover:bg-slate-100"
                      }`}
                    >

                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSiteChange(siteName)}
                        className="h-4 w-4 accent-blue-600"
                      />

                      <span className="text-sm font-medium text-slate-700">
                        {siteName}
                      </span>

                    </label>

                  );

                })}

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

        {/* ACCOUNT SECURITY */}

        <div>

          <div className="mb-4 flex items-center gap-2">

            <Lock size={18} className="text-blue-600" />

            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Account Security
            </h3>

          </div>

          {/* STATUS */}

          <div className="mb-4">

            <label className="mb-2 block text-sm font-semibold text-slate-600">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            >

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>

          {/* PASSWORD */}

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
            disabled={submitting}
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >

            {isEditMode ? (
              <Save size={18} />
            ) : (
              <Plus size={19} />
            )}

            {submitting
              ? "Please wait..."
              : isEditMode
                ? "Update Supervisor"
                : "Create Supervisor"
            }

          </button>

        </div>

      </form>

    </div>

  );

};

export default SupervisorForm;
