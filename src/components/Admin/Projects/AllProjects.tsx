"use client";

import axios from "axios";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  Clock3,
  ExternalLink,
  Filter,
  RefreshCw,
  Search,
  Users,
  X,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type SERVICE_TYPES =
  | "business_website"
  | "ai_chatbot_integration"
  | "custom_web_application"
  | "website_redesign"
  | "ecommerce_website"
  | "not_sure";

type STATUS =
  | "new-inquiry"
  | "discovery"
  | "proposal-sent"
  | "negotiation"
  | "awaiting-decision"
  | "won"
  | "lost";

type TIMELINEUNIT = "days" | "weeks" | "months";

interface Lead {
  id: string;
  message: string;
  serviceTypes: SERVICE_TYPES[];
  budget: string | null;
  timeline: {
    timelineValue: string;
    timelineUnit: TIMELINEUNIT;
  } | null;
  source: string;
  status: STATUS;
  createdAt: string | Date;
  updatedAt: string | Date;
}

interface Project {
  _id?: string;
  userId: string;
  leads: Lead[];
  createdAt: string | Date;
  updatedAt: string | Date;
}

interface FlattenedProject extends Lead {
  userId: string;
}

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const STATUS_OPTIONS: {
  value: STATUS;
  label: string;
}[] = [
  { value: "new-inquiry", label: "New Inquiry" },
  { value: "discovery", label: "Discovery" },
  { value: "proposal-sent", label: "Proposal Sent" },
  { value: "negotiation", label: "Negotiation" },
  { value: "awaiting-decision", label: "Awaiting Decision" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

const SERVICE_OPTIONS: {
  value: SERVICE_TYPES;
  label: string;
}[] = [
  {
    value: "business_website",
    label: "Business Website",
  },
  {
    value: "ai_chatbot_integration",
    label: "AI Chatbot",
  },
  {
    value: "custom_web_application",
    label: "Custom Web App",
  },
  {
    value: "website_redesign",
    label: "Website Redesign",
  },
  {
    value: "ecommerce_website",
    label: "E-commerce",
  },
  {
    value: "not_sure",
    label: "Not Sure",
  },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const formatStatus = (status: STATUS) => {
  const map: Record<STATUS, string> = {
    "new-inquiry": "New Inquiry",
    discovery: "Discovery",
    "proposal-sent": "Proposal Sent",
    negotiation: "Negotiation",
    "awaiting-decision": "Awaiting Decision",
    won: "Won",
    lost: "Lost",
  };

  return map[status] ?? status;
};

const formatService = (service: SERVICE_TYPES) => {
  const map: Record<SERVICE_TYPES, string> = {
    business_website: "Business Website",
    ai_chatbot_integration: "AI Chatbot",
    custom_web_application: "Custom Web App",
    website_redesign: "Website Redesign",
    ecommerce_website: "E-commerce",
    not_sure: "Not Sure",
  };

  return map[service] ?? service;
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

const formatTimeline = (timeline: Lead["timeline"]) => {
  if (!timeline?.timelineValue) return "Not specified";

  const value = Number(timeline.timelineValue);

  if (!Number.isNaN(value) && value === 1) {
    return `${value} ${timeline.timelineUnit.slice(0, -1)}`;
  }

  return `${timeline.timelineValue} ${timeline.timelineUnit}`;
};

const getStatusClasses = (status: STATUS) => {
  switch (status) {
    case "new-inquiry":
      return "border-amber-200 bg-amber-50 text-amber-700";

    case "discovery":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "proposal-sent":
      return "border-violet-200 bg-violet-50 text-violet-700";

    case "negotiation":
      return "border-orange-200 bg-orange-50 text-orange-700";

    case "awaiting-decision":
      return "border-cyan-200 bg-cyan-50 text-cyan-700";

    case "won":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "lost":
      return "border-red-200 bg-red-50 text-red-700";

    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
};

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

const AllProjects = () => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [projects, setProjects] = useState<Project[]>([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<"all" | STATUS>("all");

  const [serviceFilter, setServiceFilter] = useState<"all" | SERVICE_TYPES>(
    "all",
  );

  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");

  const [showFilters, setShowFilters] = useState(false);

  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null,
  );

  /* ------------------------------------------------------------------------ */
  /* Fetch projects                                                           */
  /* ------------------------------------------------------------------------ */

  const fetchProjects = useCallback(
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

        const response = await axios.get(`${backendUri}/api/admin/projects`, {
          params: {
            page,
            limit,
          },
          withCredentials: true,
        });

        const data = response.data;

        if (response.status !== 200 || !data.success) {
          throw new Error(data?.message || "Failed to fetch projects.");
        }

        setProjects(data.projects ?? []);
      } catch (error) {
        console.error("Error fetching projects:", error);

        const message = axios.isAxiosError(error)
          ? error.response?.data?.message
          : null;

        toast.error(message || "Unable to fetch projects.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUri, page, limit],
  );

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  /* ------------------------------------------------------------------------ */
  /* Flatten leads                                                            */
  /* ------------------------------------------------------------------------ */

  const flattenedProjects = useMemo<FlattenedProject[]>(() => {
    return projects.flatMap((project) =>
      (project.leads ?? []).map((lead) => ({
        ...lead,
        userId: project.userId,
      })),
    );
  }, [projects]);

  /* ------------------------------------------------------------------------ */
  /* Statistics                                                               */
  /* ------------------------------------------------------------------------ */

  const stats = useMemo(() => {
    const total = flattenedProjects.length;

    const active = flattenedProjects.filter(
      (project) => project.status !== "won" && project.status !== "lost",
    ).length;

    const won = flattenedProjects.filter(
      (project) => project.status === "won",
    ).length;

    const awaitingDecision = flattenedProjects.filter(
      (project) => project.status === "awaiting-decision",
    ).length;

    return {
      total,
      active,
      won,
      awaitingDecision,
    };
  }, [flattenedProjects]);

  /* ------------------------------------------------------------------------ */
  /* Search / filters / sorting                                                */
  /* ------------------------------------------------------------------------ */

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = flattenedProjects.filter((project) => {
      const matchesSearch =
        !query ||
        project.id.toLowerCase().includes(query) ||
        project.userId.toLowerCase().includes(query) ||
        project.message.toLowerCase().includes(query) ||
        project.source.toLowerCase().includes(query) ||
        project.serviceTypes.some((service) =>
          formatService(service).toLowerCase().includes(query),
        );

      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;

      const matchesService =
        serviceFilter === "all" || project.serviceTypes.includes(serviceFilter);

      return matchesSearch && matchesStatus && matchesService;
    });

    return filtered.sort((a, b) => {
      const first = new Date(a.createdAt).getTime();

      const second = new Date(b.createdAt).getTime();

      return sortBy === "newest" ? second - first : first - second;
    });
  }, [flattenedProjects, search, statusFilter, serviceFilter, sortBy]);

  /* ------------------------------------------------------------------------ */
  /* Pagination                                                               */
  /* ------------------------------------------------------------------------ */

  const canGoPrevious = page > 1;

  const canGoNext = projects.length === limit;

  const goPrevious = () => {
    if (!canGoPrevious) return;

    setPage((previous) => previous - 1);
    setExpandedProjectId(null);
  };

  const goNext = () => {
    if (!canGoNext) return;

    setPage((previous) => previous + 1);
    setExpandedProjectId(null);
  };

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-6">
          <div className="h-8 w-60 rounded-lg bg-slate-200" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-28 rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>

          <div className="h-16 rounded-2xl border border-slate-200 bg-white" />

          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-36 rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                Projects
              </h1>

              <p className="mt-0.5 text-sm text-slate-500">
                Review and manage client projects.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchProjects(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />

            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Projects"
            value={stats.total}
            icon={<BriefcaseBusiness className="h-5 w-5" />}
          />

          <StatCard
            label="Active"
            value={stats.active}
            icon={<Clock3 className="h-5 w-5" />}
          />

          <StatCard
            label="Awaiting Decision"
            value={stats.awaitingDecision}
            icon={<Users className="h-5 w-5" />}
          />

          <StatCard
            label="Won"
            value={stats.won}
            icon={<BriefcaseBusiness className="h-5 w-5" />}
          />
        </div>

        {/* Toolbar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                }}
                placeholder="Search project, client, service or message..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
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
            <div className="mt-3 grid gap-3 border-t border-slate-100 pt-3 md:grid-cols-3">
              <FilterSelect
                label="Status"
                value={statusFilter}
                onChange={(value) => {
                  setStatusFilter(value as "all" | STATUS);
                }}
                options={[
                  {
                    value: "all",
                    label: "All Statuses",
                  },
                  ...STATUS_OPTIONS,
                ]}
              />

              <FilterSelect
                label="Service"
                value={serviceFilter}
                onChange={(value) => {
                  setServiceFilter(value as "all" | SERVICE_TYPES);
                }}
                options={[
                  {
                    value: "all",
                    label: "All Services",
                  },
                  ...SERVICE_OPTIONS,
                ]}
              />

              <FilterSelect
                label="Sort"
                value={sortBy}
                onChange={(value) => {
                  setSortBy(value as "newest" | "oldest");
                }}
                options={[
                  {
                    value: "newest",
                    label: "Newest First",
                  },
                  {
                    value: "oldest",
                    label: "Oldest First",
                  },
                ]}
              />
            </div>
          )}
        </div>

        {/* Results */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {filteredProjects.length}
            </span>{" "}
            projects
          </p>

          <p className="text-xs text-slate-400">Page {page}</p>
        </div>

        {/* Empty */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Search className="h-5 w-5" />
            </div>

            <h2 className="mt-4 text-base font-semibold text-slate-900">
              No projects found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProjects.map((project) => {
              const expanded = expandedProjectId === project.id;

              return (
                <div
                  key={`${project.userId}-${project.id}`}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300"
                >
                  <div className="p-5">
                    <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                      {/* Project info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusClasses(
                              project.status,
                            )}`}
                          >
                            {formatStatus(project.status)}
                          </span>

                          {project.serviceTypes.map((service) => (
                            <span
                              key={service}
                              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                            >
                              {formatService(service)}
                            </span>
                          ))}
                        </div>

                        <p className="mt-3 font-mono text-xs text-slate-400">
                          Project ID: {project.id}
                        </p>

                        <p className="mt-1 line-clamp-2 text-sm font-medium leading-6 text-slate-900">
                          {project.message ||
                            "No project description provided."}
                        </p>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          <InfoItem
                            label="Client"
                            value={project.userId}
                            mono
                          />

                          <InfoItem
                            label="Budget"
                            value={project.budget || "Not specified"}
                          />

                          <InfoItem
                            label="Timeline"
                            value={formatTimeline(project.timeline)}
                          />

                          <InfoItem
                            label="Created"
                            value={formatDate(project.createdAt)}
                          />
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex shrink-0 flex-col gap-2 sm:flex-row xl:flex-col">
                        <Link
                          href={`/admin/clients/${project.userId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                          View Client
                          <ExternalLink className="h-4 w-4" />
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedProjectId(expanded ? null : project.id)
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          {expanded ? "Hide Details" : "View Details"}

                          {expanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded */}
                  {expanded && (
                    <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-5">
                      <div className="grid gap-5 lg:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                          <h3 className="text-sm font-semibold text-slate-950">
                            Project Information
                          </h3>

                          <div className="mt-4 space-y-4">
                            <InfoItem
                              label="Project ID"
                              value={project.id}
                              mono
                            />

                            <InfoItem
                              label="Client ID"
                              value={project.userId}
                              mono
                            />

                            <InfoItem
                              label="Source"
                              value={project.source || "—"}
                            />

                            <InfoItem
                              label="Created"
                              value={formatDate(project.createdAt)}
                            />

                            <InfoItem
                              label="Last Updated"
                              value={formatDate(project.updatedAt)}
                            />
                          </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                          <h3 className="text-sm font-semibold text-slate-950">
                            Client Request
                          </h3>

                          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                            {project.message || "No message provided."}
                          </div>

                          <Link
                            href={`/admin/clients/${project.userId}`}
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-800 transition hover:text-slate-950"
                          >
                            Open full client record
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Projects per page</span>

            <select
              value={limit}
              onChange={(event) => {
                setLimit(Number(event.target.value));
                setPage(1);
                setExpandedProjectId(null);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrevious}
              disabled={!canGoPrevious || refreshing}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700">
              {page}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext || refreshing}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Components                                                                 */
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

const InfoItem = ({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) => {
  return (
    <div className="min-w-0">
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

export default AllProjects;
