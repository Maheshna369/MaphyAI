"use client";

import axios from "axios";
import { UserContext } from "@/src/contexts/user.context";
import { UserRequestsContext } from "@/src/contexts/request.context";
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  History,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type REQUEST_TYPE = "lead-deletion" | "lead-modification" | "profile";

type STATUS = "pending" | "in-progress" | "resolved" | "rejected" | "cancelled";

type PRIORITY = "low" | "high" | "urgent";

interface RequestItem {
  requestId: string;
  leadId: string | null;
  requestType: REQUEST_TYPE;
  message: string | null;
  status: STATUS;
  priority: PRIORITY;
  adminResponse: string | null;
  resolvedBy: string | null;
  resolvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

interface FinalRequest {
  userId: string;
  requests: RequestItem[];
  createdAt: Date;
  updatedAt: Date;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

const Profile = ({ onClose }: { onClose: () => void }) => {
  const profileRef = useRef<HTMLDivElement>(null);
  const userContext = useContext(UserContext);
  const user = userContext?.user;

  const requestContext = useContext(UserRequestsContext);
  const requests = requestContext?.requests as FinalRequest | null | undefined;
  const setRequests = requestContext?.setRequests;
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;

  const [view, setView] = useState<"profile" | "requests">("profile");

  const [showProfileRequest, setShowProfileRequest] = useState(false);

  const [profileRequestMessage, setProfileRequestMessage] = useState("");

  const [requestSubmitting, setRequestSubmitting] = useState(false);

  const [localRequests, setLocalRequests] = useState<RequestItem[]>(
    requests?.requests ?? [],
  );

  useEffect(() => {
    setLocalRequests(requests?.requests ?? []);
  }, [requests]);

  if (!user) {
    return null;
  }

  /* ------------------------------------------------------------------------ */
  /* Helpers                                                                  */
  /* ------------------------------------------------------------------------ */

  const formatDate = (date?: string | Date | null) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(parsedDate);
  };

  const formatRequestType = (type: REQUEST_TYPE) => {
    const map: Record<REQUEST_TYPE, string> = {
      profile: "Profile Change",
      "lead-deletion": "Lead Withdrawal",
      "lead-modification": "Lead Modification",
    };

    return map[type];
  };

  const formatStatus = (status: STATUS) => {
    const map: Record<STATUS, string> = {
      pending: "Pending",
      "in-progress": "In Progress",
      resolved: "Resolved",
      rejected: "Rejected",
      cancelled: "Cancelled",
    };

    return map[status];
  };

  const getStatusClasses = (status: STATUS) => {
    const map: Record<STATUS, string> = {
      pending: "border-amber-200 bg-amber-50 text-amber-700",
      "in-progress": "border-blue-200 bg-blue-50 text-blue-700",
      resolved: "border-emerald-200 bg-emerald-50 text-emerald-700",
      rejected: "border-red-200 bg-red-50 text-red-700",
      cancelled: "border-slate-200 bg-slate-100 text-slate-600",
    };

    return map[status];
  };

  const getPriorityClasses = (priority: PRIORITY) => {
    const map: Record<PRIORITY, string> = {
      low: "border-slate-200 bg-slate-100 text-slate-600",
      high: "border-orange-200 bg-orange-50 text-orange-700",
      urgent: "border-red-200 bg-red-50 text-red-700",
    };

    return map[priority] ?? map.low;
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied to clipboard.");
    } catch (error) {
      console.error("Failed to copy:", error);
      toast.error("Unable to copy.");
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Profile request                                                          */
  /* ------------------------------------------------------------------------ */

  const handleProfileRequest = async () => {
    try {
      const message = profileRequestMessage.trim();

      if (!message) {
        toast.error("Please describe the change you want.");
        return;
      }

      if (!backendUri) {
        toast.error("Backend URL is not configured.");
        return;
      }
      setRequestSubmitting(true);
      const response = await axios.post(
        `${backendUri}/api/request/create`,
        {
          message,
          requestType: "profile",
        },
        { withCredentials: true },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success) {
          const request = data.request;
          setRequests?.((requests) => {
            if (!requests) return requests;
            return {
              ...requests,
              requests: [...(requests.requests ?? []), request],
            };
          });
          toast.success(data.message);
          setProfileRequestMessage("");
          setShowProfileRequest(false);
        } else {
          toast.info(data.message);
          setProfileRequestMessage("");
          setShowProfileRequest(false);
        }
      }
    } catch (error) {
      console.error("Error while requesting for deletion of lead: ", error);
      toast.error("An error occurred while submitting the form.");
    } finally {
      setRequestSubmitting(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Sorted requests                                                          */
  /* ------------------------------------------------------------------------ */

  const sortedRequests = useMemo(() => {
    return [...localRequests].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [localRequests]);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);
  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  return (
    <div className=" fixed inset-0 z-100 flex h-screen w-screen items-center justify-center bg-black/70 px-10 lg:px-4 backdrop-blur-sm">
      <div
        ref={profileRef}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        {/* ---------------------------------------------------------------- */}
        {/* Header                                                           */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
              {view === "profile" ? (
                <UserRound className="h-5 w-5" />
              ) : (
                <History className="h-5 w-5" />
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                {view === "profile" ? "Profile" : "Request History"}
              </h2>

              <p className="text-sm text-slate-500">
                {view === "profile"
                  ? "Your account information"
                  : "All requests submitted by you"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close profile"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Scrollable Content                                                */}
        {/* ---------------------------------------------------------------- */}

        <div
          className="min-h-0 flex-1 overflow-y-auto px-6 py-6"
          onWheel={(event) => {
            event.currentTarget.scrollTop += event.deltaY;
          }}
        >
          {/* ============================================================ */}
          {/* PROFILE VIEW                                                 */}
          {/* ============================================================ */}

          {view === "profile" && (
            <>
              {/* Identity */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-900 text-lg font-semibold text-white">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-slate-950">
                      {user.name || "Unnamed User"}
                    </h3>

                    <p className="mt-0.5 truncate text-sm text-slate-500">
                      {user.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <section className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <UserRound className="h-4 w-4 text-slate-500" />

                  <h3 className="text-sm font-semibold text-slate-900">
                    Personal Information
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoCard
                    label="Full Name"
                    value={user.name || "Not available"}
                    icon={<UserRound className="h-4 w-4" />}
                  />

                  <InfoCard
                    label="Email Address"
                    value={user.email || "Not available"}
                    icon={<Mail className="h-4 w-4" />}
                    action={
                      user.email ? (
                        <CopyButton onClick={() => handleCopy(user.email)} />
                      ) : null
                    }
                  />

                  <InfoCard
                    label="Phone Number"
                    value={user.phoneNumber?.fullNumber || "Not available"}
                    icon={<Phone className="h-4 w-4" />}
                    action={
                      user.phoneNumber?.fullNumber ? (
                        <CopyButton
                          onClick={() =>
                            handleCopy(user.phoneNumber.fullNumber)
                          }
                        />
                      ) : null
                    }
                  />

                  <InfoCard
                    label="Country"
                    value={user.phoneNumber?.country || "Not available"}
                    icon={<Phone className="h-4 w-4" />}
                  />
                </div>
              </section>

              {/* Phone Details */}
              <section className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-500" />

                  <h3 className="text-sm font-semibold text-slate-900">
                    Phone Details
                  </h3>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <DetailRow
                    label="Country"
                    value={user.phoneNumber?.country || "Not available"}
                  />

                  <DetailRow
                    label="Country Code"
                    value={user.phoneNumber?.countryCode || "Not available"}
                  />

                  <DetailRow
                    label="National Number"
                    value={user.phoneNumber?.number || "Not available"}
                  />

                  <DetailRow
                    label="Full Number"
                    value={user.phoneNumber?.fullNumber || "Not available"}
                    last
                  />
                </div>
              </section>

              {/* Account Information */}
              <section className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-slate-500" />

                  <h3 className="text-sm font-semibold text-slate-900">
                    Account Information
                  </h3>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <DetailRow
                    label="User ID"
                    value={user.userId || "Not available"}
                    mono
                    action={
                      user.userId ? (
                        <CopyButton onClick={() => handleCopy(user.userId)} />
                      ) : null
                    }
                  />

                  <DetailRow
                    label="Created At"
                    value={formatDate(user.createdAt)}
                  />

                  <DetailRow
                    label="Last Updated"
                    value={formatDate(user.updatedAt)}
                    last
                  />
                </div>
              </section>

              {/* ---------------------------------------------------------------- */}
              {/* Request Profile Change                                         */}
              {/* ---------------------------------------------------------------- */}

              <section className="mt-6">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                      <MessageSquareText className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Need to change something?
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Send a request and describe exactly what you want
                        changed in your profile.
                      </p>
                    </div>
                  </div>

                  {!showProfileRequest ? (
                    <button
                      type="button"
                      onClick={() => setShowProfileRequest(true)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
                    >
                      <MessageSquareText className="h-4 w-4" />
                      Request a Profile Change
                    </button>
                  ) : (
                    <div className="mt-4">
                      <textarea
                        value={profileRequestMessage}
                        onChange={(event) =>
                          setProfileRequestMessage(event.target.value)
                        }
                        rows={4}
                        maxLength={5000}
                        autoFocus
                        placeholder="Example: Please change my phone number to..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
                      />

                      <div className="mt-1.5 flex justify-end text-xs text-slate-400">
                        {profileRequestMessage.length}/5000
                      </div>

                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileRequestMessage("");
                            setShowProfileRequest(false);
                          }}
                          disabled={requestSubmitting}
                          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Cancel
                        </button>

                        <button
                          type="button"
                          onClick={handleProfileRequest}
                          disabled={
                            requestSubmitting || !profileRequestMessage.trim()
                          }
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {requestSubmitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              Submit Request
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Account Status */}
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-emerald-900">
                    Account Information
                  </p>

                  <p className="text-xs text-emerald-700">
                    Your profile information is securely stored.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ============================================================ */}
          {/* REQUEST HISTORY VIEW                                          */}
          {/* ============================================================ */}

          {view === "requests" && (
            <>
              {sortedRequests.length === 0 ? (
                <div className="flex min-h-90 items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                      <History className="h-5 w-5" />
                    </div>

                    <h3 className="mt-4 text-base font-semibold text-slate-900">
                      No requests yet
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Your submitted requests will appear here.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedRequests.map((request) => (
                    <div
                      key={request.requestId}
                      className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                      {/* Top row */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {formatRequestType(request.requestType)}
                          </p>

                          <p className="mt-1 font-mono text-[11px] break-all text-slate-400">
                            {request.requestId}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusClasses(
                              request.status,
                            )}`}
                          >
                            {formatStatus(request.status)}
                          </span>

                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${getPriorityClasses(
                              request.priority,
                            )}`}
                          >
                            {request.priority.charAt(0).toUpperCase() +
                              request.priority.slice(1)}
                          </span>
                        </div>
                      </div>

                      {/* Lead */}
                      {request.leadId && (
                        <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                            Lead ID
                          </p>

                          <p className="mt-1 break-all font-mono text-xs text-slate-700">
                            {request.leadId}
                          </p>
                        </div>
                      )}

                      {/* Client message */}
                      <div className="mt-4">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                          Your Request
                        </p>

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                          {request.message || "No message provided."}
                        </div>
                      </div>

                      {/* Admin response */}
                      {request.adminResponse && (
                        <div className="mt-4">
                          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                            Admin Response
                          </p>

                          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
                            {request.adminResponse}
                          </div>
                        </div>
                      )}

                      {/* Dates */}
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <CalendarDays className="h-4 w-4 text-slate-400" />

                          <span>
                            Submitted{" "}
                            <span className="font-medium text-slate-700">
                              {formatDate(request.createdAt)}
                            </span>
                          </span>
                        </div>

                        {request.resolvedAt && (
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Check className="h-4 w-4 text-emerald-600" />

                            <span>
                              Resolved{" "}
                              <span className="font-medium text-slate-700">
                                {formatDate(request.resolvedAt)}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Footer                                                           */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          {view === "requests" ? (
            <button
              type="button"
              onClick={() => setView("profile")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Profile
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setView("requests")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <History className="h-4 w-4" />
              View Request History
              {localRequests.length > 0 && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                  {localRequests.length}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 active:bg-slate-950"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Info Card                                                                  */
/* -------------------------------------------------------------------------- */

const InfoCard = ({
  label,
  value,
  icon,
  action,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  action?: React.ReactNode;
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}

        <p className="text-xs font-semibold uppercase tracking-wide">{label}</p>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="min-w-0 break-all text-sm font-medium text-slate-800">
          {value}
        </p>

        {action}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Detail Row                                                                 */
/* -------------------------------------------------------------------------- */

const DetailRow = ({
  label,
  value,
  mono = false,
  last = false,
  action,
}: {
  label: string;
  value: string;
  mono?: boolean;
  last?: boolean;
  action?: React.ReactNode;
}) => {
  return (
    <div
      className={`flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
        last ? "" : "border-b border-slate-100"
      }`}
    >
      <span className="text-xs font-medium text-slate-500">{label}</span>

      <div className="flex min-w-0 items-center gap-2">
        <span
          className={`break-all text-sm text-slate-800 ${
            mono ? "font-mono text-xs" : "font-medium"
          }`}
        >
          {value}
        </span>

        {action}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Copy Button                                                                */
/* -------------------------------------------------------------------------- */

const CopyButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
      aria-label="Copy"
    >
      <Copy className="h-3.5 w-3.5" />
    </button>
  );
};

export default Profile;
