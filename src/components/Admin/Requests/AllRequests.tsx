"use client";

import axios from "axios";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock3,
  Filter,
  Loader2,
  ExternalLink,
  MessageSquareText,
  RefreshCw,
  Search,
  ShieldAlert,
  X,
  XCircle,
} from "lucide-react";
import Link from "next/link";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type RequestStatus =
  | "pending"
  | "in-progress"
  | "resolved"
  | "rejected"
  | "cancelled";

type RequestPriority = "low" | "normal" | "high" | "urgent";

type RequestType = "profile" | "lead-deletion" | "lead-modification";

type RequestItem = {
  _id?: string;
  requestId: string;
  leadId: string | null;
  requestType: RequestType;
  message: string | null;
  status: RequestStatus;
  priority: RequestPriority;
  adminResponse?: string | null;
  resolvedBy?: string | null;
  resolvedAt?: string | Date | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
};

type FinalRequest = {
  _id?: string;
  userId: string;
  requests: RequestItem[];
};

type FlattenedRequest = RequestItem & {
  userId: string;
};

type UpdateRequestPayload = {
  userId: string;
  requestId: string;
  status?: RequestStatus;
  priority?: RequestPriority;
  adminResponse?: string | null;
};

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const STATUS_OPTIONS: {
  value: RequestStatus;
  label: string;
}[] = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
];

const PRIORITY_OPTIONS: {
  value: RequestPriority;
  label: string;
}[] = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

const TYPE_OPTIONS: {
  value: RequestType;
  label: string;
}[] = [
  { value: "profile", label: "Profile" },
  { value: "lead-deletion", label: "Lead Withdrawal" },
  { value: "lead-modification", label: "Lead Modification" },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const formatStatus = (status: RequestStatus) => {
  const map: Record<RequestStatus, string> = {
    pending: "Pending",
    "in-progress": "In Progress",
    resolved: "Resolved",
    rejected: "Rejected",
    cancelled: "Cancelled",
  };

  return map[status];
};

const formatPriority = (priority: RequestPriority) => {
  const map: Record<RequestPriority, string> = {
    low: "Low",
    normal: "Normal",
    high: "High",
    urgent: "Urgent",
  };

  return map[priority];
};

const formatRequestType = (type: RequestType) => {
  const map: Record<RequestType, string> = {
    profile: "Profile",
    "lead-deletion": "Lead Withdrawal",
    "lead-modification": "Lead Modification",
  };

  return map[type];
};

const formatDate = (date?: string | Date | null) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsed);
};

const getStatusClasses = (status: RequestStatus) => {
  switch (status) {
    case "pending":
      return "border-amber-200 bg-amber-50 text-amber-700";

    case "in-progress":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "resolved":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "rejected":
      return "border-red-200 bg-red-50 text-red-700";

    case "cancelled":
      return "border-slate-200 bg-slate-100 text-slate-600";

    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
};

const getPriorityClasses = (priority: RequestPriority) => {
  switch (priority) {
    case "urgent":
      return "border-red-200 bg-red-50 text-red-700";

    case "high":
      return "border-orange-200 bg-orange-50 text-orange-700";

    case "normal":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "low":
      return "border-slate-200 bg-slate-100 text-slate-600";

    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
};

const getTypeClasses = (type: RequestType) => {
  switch (type) {
    case "profile":
      return "border-violet-200 bg-violet-50 text-violet-700";

    case "lead-deletion":
      return "border-rose-200 bg-rose-50 text-rose-700";

    case "lead-modification":
      return "border-cyan-200 bg-cyan-50 text-cyan-700";

    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
};

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

const AllRequests = () => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;

  const [allRequests, setAllRequests] = useState<FinalRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RequestStatus>(
    "all",
  );
  const [priorityFilter, setPriorityFilter] = useState<"all" | RequestPriority>(
    "all",
  );

  const [typeFilter, setTypeFilter] = useState<"all" | RequestType>("all");

  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "priority">(
    "newest",
  );

  const [expandedRequestId, setExpandedRequestId] = useState<string | null>(
    null,
  );

  const [updatingRequestId, setUpdatingRequestId] = useState<string | null>(
    null,
  );

  const [responseDrafts, setResponseDrafts] = useState<Record<string, string>>(
    {},
  );

  const [showFilters, setShowFilters] = useState(false);

  /* ------------------------------------------------------------------------ */
  /* Fetch                                                                    */
  /* ------------------------------------------------------------------------ */

  const fetchRequests = useCallback(
    async (isRefresh = false) => {
      if (!backendUri) {
        toast.error("Backend URL is not configured.");
        setLoading(false);
        return;
      }

      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await axios.get(`${backendUri}/api/admin/requests`, {
          withCredentials: true,
        });

        const data = response.data;

        if (response.status !== 200 || !data.success) {
          throw new Error(data?.message || "Failed to fetch requests.");
        }

        setAllRequests(data.allRequests ?? []);
      } catch (error) {
        console.error("Error while fetching requests from backend:", error);

        const message = axios.isAxiosError(error)
          ? error.response?.data?.message
          : null;

        toast.error(message || "Unable to fetch requests.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUri],
  );

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  /* ------------------------------------------------------------------------ */
  /* Flatten nested request documents                                         */
  /* ------------------------------------------------------------------------ */

  const flattenedRequests = useMemo<FlattenedRequest[]>(() => {
    return allRequests.flatMap((userDocument) =>
      (userDocument.requests ?? []).map((request) => ({
        ...request,
        userId: userDocument.userId,
      })),
    );
  }, [allRequests]);

  /* ------------------------------------------------------------------------ */
  /* Statistics                                                               */
  /* ------------------------------------------------------------------------ */

  const stats = useMemo(() => {
    const total = flattenedRequests.length;

    const pending = flattenedRequests.filter(
      (request) => request.status === "pending",
    ).length;

    const inProgress = flattenedRequests.filter(
      (request) => request.status === "in-progress",
    ).length;

    const urgent = flattenedRequests.filter(
      (request) => request.priority === "urgent",
    ).length;

    const resolved = flattenedRequests.filter(
      (request) => request.status === "resolved",
    ).length;

    return {
      total,
      pending,
      inProgress,
      urgent,
      resolved,
    };
  }, [flattenedRequests]);

  /* ------------------------------------------------------------------------ */
  /* Filtering + sorting                                                      */
  /* ------------------------------------------------------------------------ */

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = flattenedRequests.filter((request) => {
      const matchesSearch =
        !query ||
        request.requestId.toLowerCase().includes(query) ||
        request.userId.toLowerCase().includes(query) ||
        request.leadId?.toLowerCase().includes(query) ||
        request.message?.toLowerCase().includes(query) ||
        request.adminResponse?.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || request.status === statusFilter;

      const matchesPriority =
        priorityFilter === "all" || request.priority === priorityFilter;

      const matchesType =
        typeFilter === "all" || request.requestType === typeFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesType;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "priority") {
        const priorityOrder: Record<RequestPriority, number> = {
          urgent: 4,
          high: 3,
          normal: 2,
          low: 1,
        };

        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }

      const first = new Date(a.createdAt ?? 0).getTime();
      const second = new Date(b.createdAt ?? 0).getTime();

      return sortBy === "newest" ? second - first : first - second;
    });
  }, [
    flattenedRequests,
    search,
    statusFilter,
    priorityFilter,
    typeFilter,
    sortBy,
  ]);

  /* ------------------------------------------------------------------------ */
  /* Update request                                                           */
  /* ------------------------------------------------------------------------ */

  const updateRequest = async (
    request: FlattenedRequest,
    updates: UpdateRequestPayload,
    successMessage = "Request updated successfully.",
  ) => {
    if (!backendUri) {
      toast.error("Backend URL is not configured.");
      return;
    }

    try {
      setUpdatingRequestId(request.requestId);

      /*
       * Change this endpoint only if your backend route differs.
       *
       * Expected backend body:
       * {
       *   userId,
       *   requestId,
       *   status?,
       *   priority?,
       *   adminResponse?
       * }
       */
      const response = await axios.patch(
        `${backendUri}/api/admin/request/update`,
        updates,
        {
          withCredentials: true,
        },
      );

      const data = response.data;

      if (response.status !== 200 || !data.success) {
        throw new Error(data?.message || "Failed to update request.");
      }

      /*
       * Update local nested state immediately.
       */
      setAllRequests((previous) =>
        previous.map((userDocument) => {
          if (userDocument.userId !== request.userId) {
            return userDocument;
          }

          return {
            ...userDocument,
            requests: userDocument.requests.map((item) =>
              item.requestId === request.requestId
                ? {
                    ...item,
                    ...(updates.status !== undefined
                      ? { status: updates.status }
                      : {}),
                    ...(updates.priority !== undefined
                      ? { priority: updates.priority }
                      : {}),
                    ...(updates.adminResponse !== undefined
                      ? {
                          adminResponse: updates.adminResponse,
                        }
                      : {}),
                    ...(data?.request?.resolvedBy !== undefined
                      ? {
                          resolvedBy: data.request.resolvedBy,
                        }
                      : {}),
                    ...(data?.request?.resolvedAt !== undefined
                      ? {
                          resolvedAt: data.request.resolvedAt,
                        }
                      : {}),
                    ...(data?.request?.updatedAt !== undefined
                      ? {
                          updatedAt: data.request.updatedAt,
                        }
                      : {}),
                  }
                : item,
            ),
          };
        }),
      );

      toast.success(successMessage);
    } catch (error) {
      console.error("Error while updating request:", error);

      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

      toast.error(message || "Unable to update request.");
    } finally {
      setUpdatingRequestId(null);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Quick actions                                                            */
  /* ------------------------------------------------------------------------ */

  const handleStatusChange = (
    request: FlattenedRequest,
    status: RequestStatus,
  ) => {
    updateRequest(
      request,
      {
        userId: request.userId,
        requestId: request.requestId,
        status,
      },
      `Request marked as ${formatStatus(status)}.`,
    );
  };

  const handlePriorityChange = (
    request: FlattenedRequest,
    priority: RequestPriority,
  ) => {
    updateRequest(
      request,
      { userId: request.userId, requestId: request.requestId, priority },
      `Priority changed to ${formatPriority(priority)}.`,
    );
  };

  const handleResponseSubmit = (request: FlattenedRequest) => {
    const responseText = responseDrafts[request.requestId]?.trim() ?? "";

    if (!responseText) {
      toast.error("Admin response cannot be empty.");
      return;
    }

    updateRequest(
      request,
      {
        userId: request.userId,
        requestId: request.requestId,
        adminResponse: responseText,
      },
      "Admin response saved.",
    );
  };

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-6">
          <div className="h-8 w-56 rounded-lg bg-slate-200" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-28 rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>

          <div className="h-16 rounded-2xl border border-slate-200 bg-white" />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-20 border-b border-slate-100 bg-white"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* ---------------------------------------------------------------- */}
        {/* Header                                                           */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                <ShieldAlert className="h-5 w-5" />
              </div>

              <div>
                <h1 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  User Requests
                </h1>

                <p className="mt-0.5 text-sm text-slate-500">
                  Review and manage client requests.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchRequests(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />

            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Statistics                                                       */}
        {/* ---------------------------------------------------------------- */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard
            label="Total Requests"
            value={stats.total}
            icon={<MessageSquareText className="h-5 w-5" />}
          />

          <StatCard
            label="Pending"
            value={stats.pending}
            icon={<Clock3 className="h-5 w-5" />}
          />

          <StatCard
            label="In Progress"
            value={stats.inProgress}
            icon={<AlertCircle className="h-5 w-5" />}
          />

          <StatCard
            label="Urgent"
            value={stats.urgent}
            icon={<ShieldAlert className="h-5 w-5" />}
          />

          <StatCard
            label="Resolved"
            value={stats.resolved}
            icon={<CheckCircle2 className="h-5 w-5" />}
          />
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Toolbar                                                          */}
        {/* ---------------------------------------------------------------- */}

        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search request, user, lead or message..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((previous) => !previous)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <Filter className="h-4 w-4" />
              Filters
              {showFilters ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {showFilters && (
            <div className="mt-3 grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2 lg:grid-cols-4">
              <FilterSelect
                label="Request Type"
                value={typeFilter}
                onChange={(value) =>
                  setTypeFilter(value as "all" | RequestType)
                }
                options={[
                  {
                    value: "all",
                    label: "All Types",
                  },
                  ...TYPE_OPTIONS,
                ]}
              />

              <FilterSelect
                label="Status"
                value={statusFilter}
                onChange={(value) =>
                  setStatusFilter(value as "all" | RequestStatus)
                }
                options={[
                  {
                    value: "all",
                    label: "All Statuses",
                  },
                  ...STATUS_OPTIONS,
                ]}
              />

              <FilterSelect
                label="Priority"
                value={priorityFilter}
                onChange={(value) =>
                  setPriorityFilter(value as "all" | RequestPriority)
                }
                options={[
                  {
                    value: "all",
                    label: "All Priorities",
                  },
                  ...PRIORITY_OPTIONS,
                ]}
              />

              <FilterSelect
                label="Sort"
                value={sortBy}
                onChange={(value) =>
                  setSortBy(value as "newest" | "oldest" | "priority")
                }
                options={[
                  {
                    value: "newest",
                    label: "Newest First",
                  },
                  {
                    value: "oldest",
                    label: "Oldest First",
                  },
                  {
                    value: "priority",
                    label: "Priority",
                  },
                ]}
              />
            </div>
          )}
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Result count                                                     */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {filteredRequests.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">
              {flattenedRequests.length}
            </span>{" "}
            requests
          </p>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Empty state                                                      */}
        {/* ---------------------------------------------------------------- */}

        {filteredRequests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Search className="h-5 w-5" />
            </div>

            <h2 className="mt-4 text-base font-semibold text-slate-900">
              No requests found
            </h2>

            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              Try changing the search or filter criteria.
            </p>
          </div>
        ) : (
          <>
            {/* ------------------------------------------------------------ */}
            {/* Desktop table                                                 */}
            {/* ------------------------------------------------------------ */}

            <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-275 border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80">
                      <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Request
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        User / Lead
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Type
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Priority
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Status
                      </th>

                      <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRequests.map((request) => {
                      const expanded = expandedRequestId === request.requestId;

                      const updating = updatingRequestId === request.requestId;

                      return (
                        <React.Fragment key={request.requestId}>
                          <tr
                            className={`border-b border-slate-100 transition-colors ${
                              expanded
                                ? "bg-slate-50/70"
                                : "hover:bg-slate-50/50"
                            }`}
                          >
                            <td className="px-5 py-4 align-top">
                              <div className="max-w-sm">
                                <p className="truncate font-mono text-xs text-slate-500">
                                  {request.requestId}
                                </p>

                                <p className="mt-1.5 line-clamp-2 text-sm font-medium text-slate-900">
                                  {request.message || "No message provided"}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {formatDate(request.createdAt)}
                                </p>
                              </div>
                            </td>

                            <td className="px-5 py-4 align-top">
                              <p className="max-w-55 truncate font-mono text-xs text-slate-700">
                                {request.userId}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                Lead: {request.leadId || "Profile request"}
                              </p>
                            </td>

                            <td className="px-5 py-4 align-top">
                              <Badge
                                className={getTypeClasses(request.requestType)}
                              >
                                {formatRequestType(request.requestType)}
                              </Badge>
                            </td>

                            <td className="px-5 py-4 align-top">
                              <select
                                value={request.priority}
                                disabled={updating}
                                onChange={(event) =>
                                  handlePriorityChange(
                                    request,
                                    event.target.value as RequestPriority,
                                  )
                                }
                                className={`rounded-lg border px-3 py-2 text-xs font-semibold outline-none transition disabled:cursor-not-allowed disabled:opacity-60 ${getPriorityClasses(
                                  request.priority,
                                )}`}
                              >
                                {PRIORITY_OPTIONS.map((option) => (
                                  <option
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            </td>

                            <td className="px-5 py-4 align-top">
                              <select
                                value={request.status}
                                disabled={updating}
                                onChange={(event) =>
                                  handleStatusChange(
                                    request,
                                    event.target.value as RequestStatus,
                                  )
                                }
                                className={`rounded-lg border px-3 py-2 text-xs font-semibold outline-none transition disabled:cursor-not-allowed disabled:opacity-60 ${getStatusClasses(
                                  request.status,
                                )}`}
                              >
                                {STATUS_OPTIONS.map((option) => (
                                  <option
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            </td>

                            <td className="px-5 py-4 text-right align-top">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedRequestId(
                                    expanded ? null : request.requestId,
                                  )
                                }
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                              >
                                {expanded ? "Close" : "Manage"}

                                {expanded ? (
                                  <ChevronUp className="h-4 w-4" />
                                ) : (
                                  <ChevronDown className="h-4 w-4" />
                                )}
                              </button>
                            </td>
                          </tr>

                          {expanded && (
                            <tr className="border-b border-slate-200 bg-slate-50/50">
                              <td colSpan={6} className="px-5 py-5">
                                <RequestDetails
                                  request={request}
                                  response={
                                    responseDrafts[request.requestId] ??
                                    request.adminResponse ??
                                    ""
                                  }
                                  updating={updating}
                                  onResponseChange={(value) =>
                                    setResponseDrafts((previous) => ({
                                      ...previous,
                                      [request.requestId]: value,
                                    }))
                                  }
                                  onSaveResponse={() =>
                                    handleResponseSubmit(request)
                                  }
                                  onQuickStatusChange={(status) =>
                                    handleStatusChange(request, status)
                                  }
                                />
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* Mobile / tablet cards                                        */}
            {/* ------------------------------------------------------------ */}

            <div className="space-y-3 lg:hidden">
              {filteredRequests.map((request) => {
                const expanded = expandedRequestId === request.requestId;

                const updating = updatingRequestId === request.requestId;

                return (
                  <div
                    key={request.requestId}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs text-slate-400">
                            {request.requestId}
                          </p>

                          <p className="mt-2 text-sm font-semibold text-slate-900">
                            {request.message || "No message provided"}
                          </p>
                        </div>

                        <Badge className={getStatusClasses(request.status)}>
                          {formatStatus(request.status)}
                        </Badge>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge className={getTypeClasses(request.requestType)}>
                          {formatRequestType(request.requestType)}
                        </Badge>

                        <Badge className={getPriorityClasses(request.priority)}>
                          {formatPriority(request.priority)}
                        </Badge>
                      </div>

                      <div className="mt-4 space-y-1 text-xs text-slate-500">
                        <p>
                          <span className="font-medium text-slate-700">
                            User:
                          </span>{" "}
                          <span className="font-mono">{request.userId}</span>
                        </p>

                        <p>
                          <span className="font-medium text-slate-700">
                            Lead:
                          </span>{" "}
                          {request.leadId || "Profile request"}
                        </p>

                        <p>
                          <span className="font-medium text-slate-700">
                            Created:
                          </span>{" "}
                          {formatDate(request.createdAt)}
                        </p>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <select
                          value={request.status}
                          disabled={updating}
                          onChange={(event) =>
                            handleStatusChange(
                              request,
                              event.target.value as RequestStatus,
                            )
                          }
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:ring-4 focus:ring-slate-100 disabled:opacity-60"
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>

                        <select
                          value={request.priority}
                          disabled={updating}
                          onChange={(event) =>
                            handlePriorityChange(
                              request,
                              event.target.value as RequestPriority,
                            )
                          }
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:ring-4 focus:ring-slate-100 disabled:opacity-60"
                        >
                          {PRIORITY_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRequestId(
                            expanded ? null : request.requestId,
                          )
                        }
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        {expanded ? "Hide Details" : "Manage Request"}

                        {expanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {expanded && (
                      <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
                        <RequestDetails
                          request={request}
                          response={
                            responseDrafts[request.requestId] ??
                            request.adminResponse ??
                            ""
                          }
                          updating={updating}
                          onResponseChange={(value) =>
                            setResponseDrafts((previous) => ({
                              ...previous,
                              [request.requestId]: value,
                            }))
                          }
                          onSaveResponse={() => handleResponseSubmit(request)}
                          onQuickStatusChange={(status) =>
                            handleStatusChange(request, status)
                          }
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Stat Card                                                                  */
/* -------------------------------------------------------------------------- */

const StatCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>

          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            {value}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
          {icon}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Filter Select                                                              */
/* -------------------------------------------------------------------------- */

const FilterSelect = ({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: {
    value: string;
    label: string;
  }[];
}) => {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

/* -------------------------------------------------------------------------- */
/* Badge                                                                      */
/* -------------------------------------------------------------------------- */

const Badge = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* Request Details                                                            */
/* -------------------------------------------------------------------------- */

const RequestDetails = ({
  request,
  response,
  updating,
  onResponseChange,
  onSaveResponse,
  onQuickStatusChange,
}: {
  request: FlattenedRequest;
  response: string;
  updating: boolean;
  onResponseChange: (value: string) => void;
  onSaveResponse: () => void;
  onQuickStatusChange: (status: RequestStatus) => void;
}) => {
  const hasLead =
    request.leadId &&
    ["lead-deletion", "lead-modification"].includes(request.requestType);
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      {/* Request information */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-950">
            Request Details
          </h3>

          <div className="flex gap-2">
            <Badge className={getTypeClasses(request.requestType)}>
              {formatRequestType(request.requestType)}
            </Badge>

            <Badge className={getStatusClasses(request.status)}>
              {formatStatus(request.status)}
            </Badge>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <DetailItem label="Request ID" value={request.requestId} mono />

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              User
            </p>

            <div className="mt-1 flex items-center gap-2">
              <span className="break-all font-mono text-xs text-slate-700">
                {request.userId}
              </span>

              {request.requestType === "profile" && (
                <Link
                  href={`/admin/clients/${request.userId}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                >
                  View Client
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Lead
            </p>

            {hasLead ? (
              <div className="mt-1 flex items-center gap-2">
                <span className="break-all font-mono text-xs text-slate-700">
                  {request.leadId}
                </span>

                <Link
                  href={`/admin/clients/${request.leadId}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                >
                  View Lead
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <p className="mt-1 text-sm text-slate-400">Not applicable</p>
            )}
          </div>

          <DetailItem label="Created" value={formatDate(request.createdAt)} />

          <DetailItem
            label="Last Updated"
            value={formatDate(request.updatedAt)}
          />

          <DetailItem
            label="Resolved At"
            value={formatDate(request.resolvedAt)}
          />
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Client Message
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            {request.message || "No message was provided for this request."}
          </div>
        </div>

        {request.adminResponse && (
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Current Admin Response
            </p>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
              {request.adminResponse}
            </div>
          </div>
        )}
      </div>

      {/* Admin actions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-slate-950">Admin Actions</h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Update the request status or send a response to the client.
        </p>

        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Quick Status
          </p>

          <div className="grid grid-cols-2 gap-2">
            <QuickActionButton
              label="In Progress"
              icon={<Clock3 className="h-4 w-4" />}
              disabled={updating || request.status === "in-progress"}
              onClick={() => onQuickStatusChange("in-progress")}
            />

            <QuickActionButton
              label="Resolve"
              icon={<CheckCircle2 className="h-4 w-4" />}
              disabled={updating || request.status === "resolved"}
              onClick={() => onQuickStatusChange("resolved")}
            />

            <QuickActionButton
              label="Reject"
              icon={<XCircle className="h-4 w-4" />}
              disabled={updating || request.status === "rejected"}
              onClick={() => onQuickStatusChange("rejected")}
            />

            <QuickActionButton
              label="Cancel"
              icon={<X className="h-4 w-4" />}
              disabled={updating || request.status === "cancelled"}
              onClick={() => onQuickStatusChange("cancelled")}
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Admin Response
            </span>

            <textarea
              value={response}
              onChange={(event) => onResponseChange(event.target.value)}
              rows={5}
              maxLength={5000}
              placeholder="Write a response for the client..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
            />

            <div className="mt-1.5 flex justify-end text-xs text-slate-400">
              {response.length}/5000
            </div>
          </label>
        </div>

        <button
          type="button"
          onClick={onSaveResponse}
          disabled={updating || !response.trim()}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {updating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <MessageSquareText className="h-4 w-4" />
              Save Response
            </>
          )}
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Detail Item                                                                */
/* -------------------------------------------------------------------------- */

const DetailItem = ({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) => {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p
        className={`mt-1 break-all text-sm text-slate-700 ${
          mono ? "font-mono text-xs" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Quick Action Button                                                        */
/* -------------------------------------------------------------------------- */

const QuickActionButton = ({
  label,
  icon,
  onClick,
  disabled,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  disabled: boolean;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {icon}
      {label}
    </button>
  );
};

export default AllRequests;
