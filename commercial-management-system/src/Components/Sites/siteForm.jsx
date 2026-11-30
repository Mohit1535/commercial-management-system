import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
const SiteForm = ({ initialData, onSuccess, onCancel }) => {

    const [formData, setFormData] = useState({
        siteName: initialData?.siteName || "",
        status: initialData?.status || "ACTIVE",
    });

    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.siteName.trim()) {
            toast.error("Site name is required");
            return;
        }

        try {
            setSubmitting(true);

            if (initialData?._id) {
                await api.put(`/sites/${initialData._id}`, formData);
                toast.success("Site updated successfully");
            } else {
                await api.post("/sites", formData);
                toast.success("Site added successfully");
            }

            onSuccess();

        } catch (error) {
            console.error("Site form error:", error);

            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* SITE NAME */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Site Name <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    name="siteName"
                    value={formData.siteName}
                    onChange={handleChange}
                    placeholder="Enter site name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
            </div>

            {/* ADDRESS */}
           

            {/* DESCRIPTION */}
       

            {/* STATUS */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Status
                </label>

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                </select>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={submitting}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitting ? (
                        <>
                            <Loader2 size={17} className="animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Plus size={17} />
                            {initialData ? "Update Site" : "Add Site"}
                        </>
                    )}
                </button>

            </div>

        </form>
    );
};
export default SiteForm