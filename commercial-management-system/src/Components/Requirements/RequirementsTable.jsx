import { useState } from "react";
import { useAuth } from "../../Context/authContext";
import { Image as ImageIcon, Pencil, Trash, X } from "lucide-react";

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

const DELIVERY_STYLES = {
  PENDING: "bg-amber-50 text-amber-700 hover:bg-amber-100",
  ONHOLD: "bg-orange-50 text-orange-700 hover:bg-orange-100",
  DISPATCH: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
};

const DELIVERY_ACTION_LABELS = {
  PENDING: "Move to On Hold",
  ONHOLD: "Mark as Dispatched",
  DISPATCH: "Move back to On Hold",
};

const RequirementTable = ({
  requirements = [],
  onStatusChange,
  onEdit,
  onDeliveryStatus,
  onDelete,
}) => {
  const { user } = useAuth();
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";
  const [previewImage, setPreviewImage] = useState(null);

  const requirementList = Array.isArray(requirements)
    ? requirements
    : [];

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);
    return Number.isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleDateString();
  };

  const getSites = (value) => {
    const siteList = Array.isArray(value)
      ? value
      : value
        ? [value]
        : [];

    return (
      siteList
        .map((site) =>
          typeof site === "string"
            ? site
            : site?.siteName || site?.name
        )
        .filter(Boolean)
        .join(", ") || "—"
    );
  };

  const getPermissionStyle = (status) => {
    const normalizedStatus = status?.toUpperCase();

    if (normalizedStatus === "APPROVED") {
      return "bg-emerald-50 text-emerald-700";
    }

    if (
      normalizedStatus === "UNAPPROVED" ||
      normalizedStatus === "REJECTED"
    ) {
      return "bg-rose-50 text-rose-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Requirements
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {requirementList.length}{" "}
              {requirementList.length === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                {isAdmin && (
                  <th className="px-5 py-3 font-semibold">Supervisor</th>
                )}
                <th className="px-5 py-3 font-semibold">Enquiry date</th>
                <th className="px-5 py-3 font-semibold">Required by</th>
                <th className="px-5 py-3 font-semibold">Item</th>
                <th className="px-5 py-3 font-semibold">Amount</th>
                <th className="px-5 py-3 font-semibold">Quantity</th>
                <th className="px-5 py-3 font-semibold">Sites</th>
                <th className="px-5 py-3 font-semibold">Description</th>
                <th className="px-5 py-3 font-semibold">Image</th>
                <th className="px-5 py-3 font-semibold">Permission</th>
                <th className="px-5 py-3 font-semibold">Delivery</th>
                {!isAdmin && (
                  <th className="px-5 py-3 font-semibold">Action</th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {requirementList.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 11 : 11}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    No requirements to show.
                  </td>
                </tr>
              ) : (
                requirementList.map((item) => {
                  const supervisor =
                    item.supervisors || item.supervisor;

                  const supervisorName = supervisor
                    ? `${supervisor.firstName || ""} ${
                        supervisor.lastName || ""
                      }`.trim()
                    : "";

                  const imageUrl = getImageUrl(item.uploadImage);
                  const permissionStatus =
                    item.status?.toUpperCase() || "PENDING";
                  const deliveryStatus =
                    item.deliveryStatus?.toUpperCase() || "PENDING";

                  const deliveryStyle =
                    DELIVERY_STYLES[deliveryStatus] ||
                    DELIVERY_STYLES.PENDING;

                  const deliveryAction =
                    DELIVERY_ACTION_LABELS[deliveryStatus] ||
                    DELIVERY_ACTION_LABELS.PENDING;

                  return (
                    <tr
                      key={item.id || item._id}
                      className="transition hover:bg-slate-50/80"
                    >
                      {isAdmin && (
                        <td className="px-5 py-4 font-medium text-slate-800">
                          {supervisorName || "—"}
                        </td>
                      )}

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {formatDate(item.createdAt)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {formatDate(item.requirementDate)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {item.itemName || "—"}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {item.amount ?? "—"}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {item.quantity ?? "—"}
                      </td>

                      <td className="max-w-48 px-5 py-4 text-slate-600">
                        {getSites(item.sites)}
                      </td>

                      <td className="max-w-56 px-5 py-4 text-slate-600">
                        <span className="line-clamp-2">
                          {item.description || "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {imageUrl ? (
                          <button
                            type="button"
                            onClick={() => setPreviewImage(imageUrl)}
                            className="group block h-12 w-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                            title="View image"
                          >
                            <img
                              src={imageUrl}
                              alt={item.itemName || "Requirement"}
                              className="h-full w-full object-cover transition duration-200 group-hover:scale-110"
                              onError={() =>
                                console.error(
                                  "Requirement image failed to load:",
                                  imageUrl
                                )
                              }
                            />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <ImageIcon size={16} />
                            No image
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {isAdmin && onStatusChange ? (
                          <button
                            type="button"
                            onClick={() => onStatusChange(item)}
                            className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${
                              permissionStatus === "APPROVED"
                                ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                                : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                            }`}
                          >
                            {permissionStatus === "APPROVED"
                              ? "Unapprove"
                              : "Approve"}
                          </button>
                        ) : (
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${getPermissionStyle(
                              permissionStatus
                            )}`}
                          >
                            {permissionStatus}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {isAdmin && onDeliveryStatus ? (
                          <button
                            type="button"
                            onClick={() => onDeliveryStatus(item)}
                            className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${deliveryStyle}`}
                          >
                            {deliveryAction}
                          </button>
                        ) : (
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${deliveryStyle}`}
                          >
                            {deliveryStatus}
                          </span>
                        )}
                      </td>

                      {!isAdmin && (
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            {onEdit && (
                              <button
                                type="button"
                                onClick={() => onEdit(item)}
                                aria-label={`Edit ${
                                  item.itemName || "requirement"
                                }`}
                                title="Edit requirement"
                                className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-100 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                              >
                                <Pencil size={15} />
                                Edit
                              </button>
                            )}

                            {onDelete && (
                              <button
                                type="button"
                                onClick={() => onDelete(item._id)}
                                aria-label={`Delete ${
                                  item.itemName || "requirement"
                                }`}
                                title="Delete requirement"
                                className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 shadow-sm transition hover:-translate-y-0.5 hover:border-rose-300 hover:bg-rose-100 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
                              >
                                <Trash size={15} />
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute -right-3 -top-3 z-10 rounded-full bg-white p-2 text-slate-700 shadow-lg transition hover:bg-slate-100"
              aria-label="Close image preview"
            >
              <X size={20} />
            </button>

            <img
              src={previewImage}
              alt="Requirement preview"
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default RequirementTable;