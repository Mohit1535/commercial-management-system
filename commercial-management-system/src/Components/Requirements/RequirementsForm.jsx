import { useEffect, useRef, useState } from "react";
import api from "../../axios/api";
import toast from "react-hot-toast";
import { ImagePlus, X, Upload } from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const API_ORIGIN = new URL(API_URL).origin;

const getImageUrl = (image) => {
  const value =
    typeof image === "string"
      ? image
      : image?.url || image?.secure_url || image?.path || "";

  if (!value) return "";
  if (/^(https?:|data:|blob:)/i.test(value)) return value;

  return new URL(value.replace(/^\/+/, ""), `${API_ORIGIN}/`).href;
};

const toDateInputValue = (value) => {
  if (!value) return "";
  const datePart = String(value).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(datePart) ? datePart : "";
};

const emptyForm = {
  itemName: "",
  amount: "",
  quantity: "",
  requirementDate: "",
  sites: [],
  description: "",
  uploadImage: "",
};

const RequirementForm = ({
  sites = [],
  onSuccess,
  onCancel,
  initialData,
}) => {
  const [formData, setFormData] = useState(emptyForm);
  const [selectFile, setSelectFile] = useState(null);
  const [localPreview, setLocalPreview] = useState("");
  const [removeExistingImage, setRemoveExistingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const isEditMode = Boolean(initialData?._id);

  useEffect(() => {
    setSelectFile(null);
    setRemoveExistingImage(false);

    if (!initialData) {
      setFormData(emptyForm);
      return;
    }

    setFormData({
      itemName: initialData.itemName || "",
      amount: initialData.amount ?? "",
      quantity: initialData.quantity ?? "",
      description: initialData.description || "",
      uploadImage: initialData.uploadImage || "",
      requirementDate: toDateInputValue(initialData.requirementDate),
      sites: Array.isArray(initialData.sites)
        ? initialData.sites.map((site) =>
            typeof site === "object" ? site._id : site
          )
        : initialData.sites
          ? [initialData.sites._id || initialData.sites]
          : [],
    });
  }, [initialData]);

  useEffect(() => {
    if (!selectFile) {
      setLocalPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectFile);
    setLocalPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectFile]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload JPG, PNG, WEBP or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      event.target.value = "";
      return;
    }

    setSelectFile(file);
    setRemoveExistingImage(false);
  };

  const handleChooseImage = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    setSelectFile(null);
    setRemoveExistingImage(true);
    setFormData((prev) => ({ ...prev, uploadImage: "" }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSiteChange = (event) => {
    const siteId = event.target.value;
    setFormData((prev) => ({
      ...prev,
      sites: siteId ? [siteId] : [],
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.itemName.trim()) {
      return toast.error("Please enter item name");
    }

    if (!formData.sites.length) {
      return toast.error("Please select at least one site");
    }

    if (formData.amount === "" || Number(formData.amount) < 0) {
      return toast.error("Please enter a valid amount");
    }

    if (!formData.requirementDate) {
      return toast.error("Please enter a valid date");
    }

    if (formData.quantity === "" || Number(formData.quantity) < 1) {
      return toast.error("Please enter a valid quantity");
    }

    try {
      setSubmitting(true);

      const data = new FormData();
      data.append("itemName", formData.itemName.trim());
      data.append("amount", String(Number(formData.amount)));
      data.append("quantity", String(Number(formData.quantity)));
      data.append("requirementDate", formData.requirementDate);
      data.append("sites", JSON.stringify(formData.sites));
      data.append("description", formData.description);

      if (selectFile) {
        data.append("uploadImage", selectFile);
      }

      if (isEditMode && removeExistingImage) {
        data.append("removeImage", "true");
      }

      const url = isEditMode
        ? `/requirements/${initialData._id}`
        : "/requirements";

      const response = isEditMode
        ? await api.put(url, data)
        : await api.post(url, data);

      toast.success(
        isEditMode
          ? "Requirement updated successfully!"
          : "Requirement submitted successfully!"
      );

      onSuccess?.(response.data);
    } catch (error) {
      console.error(
        "Requirement Submit Error:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.details ||
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to submit requirement"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const imagePreview =
    localPreview ||
    (!removeExistingImage ? getImageUrl(formData.uploadImage) : "");

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Item Name
        </label>
        <input
          type="text"
          name="itemName"
          value={formData.itemName}
          onChange={handleChange}
          placeholder="Enter requirement name"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Amount
          </label>
          <input
            type="number"
            name="amount"
            min="0"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Enter amount"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Quantity
          </label>
          <input
            type="number"
            name="quantity"
            min="1"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Enter quantity"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Site
          </label>
          <select
            value={formData.sites[0] || ""}
            onChange={handleSiteChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            required
          >
            <option value="">Select Site</option>
            {sites.map((site) => {
              const siteValue =
                typeof site === "object" ? site._id : site;
              const siteLabel =
                typeof site === "object"
                  ? site.siteName || site.name
                  : site;

              return (
                <option key={siteValue} value={siteValue}>
                  {siteLabel}
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Requirement Date
          </label>
          <input
            type="date"
            name="requirementDate"
            value={formData.requirementDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Upload Image
        </label>

        <input
          ref={fileInputRef}
          type="file"
          id="uploadImage"
          name="uploadImage"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFile}
          className="hidden"
        />

        <div className="rounded-xl border-2 border-dashed border-slate-300 p-5">
          {imagePreview ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">
                  {selectFile ? "New Image Preview" : "Current Image"}
                </p>
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  <X size={16} />
                  Remove image
                </button>
              </div>

              <img
                src={imagePreview}
                alt="Requirement preview"
                className="h-48 w-full rounded-xl border border-slate-200 bg-slate-50 object-contain"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center py-5">
              <ImagePlus size={30} className="mb-3 text-blue-600" />
              <p className="mb-3 text-sm text-slate-500">
                PNG, JPG, WEBP or GIF · Maximum 5MB
              </p>
            </div>
          )}

          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={handleChooseImage}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Upload size={16} />
              {imagePreview ? "Change image" : "Upload image"}
            </button>

            {selectFile && (
              <button
                type="button"
                onClick={() => {
                  setSelectFile(null);
                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Undo change
              </button>
            )}
          </div>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your requirement..."
          rows={4}
          className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting
            ? "Submitting..."
            : isEditMode
              ? "Update Requirement"
              : "Submit Requirement"}
        </button>
      </div>
    </form>
  );
};

export default RequirementForm;