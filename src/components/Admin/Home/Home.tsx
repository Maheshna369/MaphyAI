"use client";

import axios from "axios";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  ExternalLink,
  RefreshCw,
  ShieldAlert,
  Users,
} from "lucide-react";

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

type ProjectStatus =
  | "new-inquiry"
  | "discovery"
  | "proposal-sent"
  | "negotiation"
  | "awaiting-decision"
  | "won"
  | "lost";

interface DashboardStats {
  clients: number;
  projects: number;
  activeProjects: number;
  pendingRequests: number;
  urgentRequests: number;
  wonProjects: number;
}

interface DashboardAttention {
  pendingRequests: number;
  urgentRequests: number;
  awaitingDecision: number;
  newInquiries: number;
}

interface DashboardPipeline {
  "new-inquiry": number;
  discovery: number;
  "proposal-sent": number;
  negotiation: number;
  "awaiting-decision": number;
  won: number;
  lost: number;
}

interface RecentRequest {
  requestId: string;
  userId: string;
  leadId: string | null;
  requestType: RequestType;
  message: string | null;
  status: RequestStatus;
  priority: RequestPriority;
  createdAt: string | Date;
}

interface RecentProject {
  id: string;
  userId: string;
  message: string;
  budget: string | null;
  status: ProjectStatus;
  createdAt: string | Date;
}

interface ActivityItem {
  id: string;
  type:
    | "project-created"
    | "request-created"
    | "request-updated"
    | "client-updated";
  title: string;
  description: string;
  createdAt: string | Date;
  href?: string;
}

interface DashboardData {
  stats: DashboardStats;
  attention: DashboardAttention;
  pipeline: DashboardPipeline;
  recentRequests: RecentRequest[];
  recentProjects: RecentProject[];
  recentActivity: ActivityItem[];
}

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

const formatRequestType = (type: RequestType) => {
  const map: Record<RequestType, string> = {
    profile: "Profile",
    "lead-deletion": "Lead Withdrawal",
    "lead-modification": "Lead Modification",
  };

  return map[type];
};

const formatProjectStatus = (status: ProjectStatus) => {
  const map: Record<ProjectStatus, string> = {
    "new-inquiry": "New Inquiry",
    discovery: "Discovery",
    "proposal-sent": "Proposal Sent",
    negotiation: "Negotiation",
    "awaiting-decision": "Awaiting Decision",
    won: "Won",
    lost: "Lost",
  };

  return map[status];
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

const formatRelativeTime = (date?: string | Date | null) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "—";
  }

  const diff = Date.now() - parsed.getTime();
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  return formatDate(date);
};

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";

  return "Good evening";
};

const getRequestStatusClasses = (status: RequestStatus) => {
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

const getProjectStatusClasses = (status: ProjectStatus) => {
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

const Home = () => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;

  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const greeting = useMemo(() => getGreeting(), []);

  /* ------------------------------------------------------------------------ */
  /* Fetch dashboard                                                          */
  /* ------------------------------------------------------------------------ */

  const fetchDashboard = useCallback(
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

        const response = await axios.get(`${backendUri}/api/admin/dashboard`, {
          withCredentials: true,
        });

        const data = response.data;

        if (response.status !== 200 || !data.success) {
          throw new Error(data?.message || "Failed to fetch dashboard.");
        }

        setDashboard(data.dashboard);

        if (isRefresh) {
          toast.success("Dashboard refreshed.");
        }
      } catch (error) {
        console.error("Error while fetching admin dashboard:", error);

        const message = axios.isAxiosError(error)
          ? error.response?.data?.message
          : null;

        toast.error(message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUri],
  );

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  /* ------------------------------------------------------------------------ */
  /* Loading                                                                  */
  /* ------------------------------------------------------------------------ */

  if (loading || !dashboard) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-6 w-40 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-64 rounded bg-slate-200" />
            </div>

            <div className="h-10 w-24 rounded-xl bg-slate-200" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-28 rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.1fr_1fr]">
            <div className="h-72 rounded-2xl border border-slate-200 bg-white" />
            <div className="h-72 rounded-2xl border border-slate-200 bg-white" />
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            <div className="h-80 rounded-2xl border border-slate-200 bg-white" />
            <div className="h-80 rounded-2xl border border-slate-200 bg-white" />
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{greeting}</p>

            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor clients, projects and requests from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchDashboard(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />

            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </section>

        {/* KPI cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Clients"
            value={dashboard.stats.clients}
            icon={<Users className="h-5 w-5" />}
          />

          <StatCard
            label="Projects"
            value={dashboard.stats.projects}
            icon={<BriefcaseBusiness className="h-5 w-5" />}
          />

          <StatCard
            label="Active"
            value={dashboard.stats.activeProjects}
            icon={<Clock3 className="h-5 w-5" />}
          />

          <StatCard
            label="Pending Requests"
            value={dashboard.stats.pendingRequests}
            icon={<AlertCircle className="h-5 w-5" />}
          />

          <StatCard
            label="Urgent"
            value={dashboard.stats.urgentRequests}
            icon={<ShieldAlert className="h-5 w-5" />}
          />

          <StatCard
            label="Won"
            value={dashboard.stats.wonProjects}
            icon={<CheckCircle2 className="h-5 w-5" />}
          />
        </section>

        {/* Attention + Pipeline */}
        <section className="grid gap-5 xl:grid-cols-[1.05fr_1fr]">
          {/* Needs Attention */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-950">
                  Needs Attention
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Items that may require action.
                </p>
              </div>

              <ShieldAlert className="h-5 w-5 text-slate-400" />
            </div>

            <div className="mt-5 space-y-3">
              <AttentionRow
                label="Pending Requests"
                value={dashboard.attention.pendingRequests}
                href="/admin/requests"
                accent="amber"
              />

              <AttentionRow
                label="Urgent Requests"
                value={dashboard.attention.urgentRequests}
                href="/admin/requests"
                accent="red"
              />

              <AttentionRow
                label="Awaiting Decision"
                value={dashboard.attention.awaitingDecision}
                href="/admin/projects"
                accent="blue"
              />

              <AttentionRow
                label="New Inquiries"
                value={dashboard.attention.newInquiries}
                href="/admin/projects"
                accent="violet"
              />
            </div>
          </div>

          {/* Pipeline */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-950">
                  Project Pipeline
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Current project distribution by stage.
                </p>
              </div>

              <BriefcaseBusiness className="h-5 w-5 text-slate-400" />
            </div>

            <div className="mt-5 space-y-4">
              <PipelineRow
                label="New Inquiry"
                value={dashboard.pipeline["new-inquiry"]}
              />

              <PipelineRow
                label="Discovery"
                value={dashboard.pipeline.discovery}
              />

              <PipelineRow
                label="Proposal Sent"
                value={dashboard.pipeline["proposal-sent"]}
              />

              <PipelineRow
                label="Negotiation"
                value={dashboard.pipeline.negotiation}
              />

              <PipelineRow
                label="Awaiting Decision"
                value={dashboard.pipeline["awaiting-decision"]}
              />

              <PipelineRow label="Won" value={dashboard.pipeline.won} />

              <PipelineRow label="Lost" value={dashboard.pipeline.lost} />
            </div>
          </div>
        </section>

        {/* Recent Requests + Recent Projects */}
        <section className="grid gap-5 xl:grid-cols-2">
          {/* Requests */}
          <DashboardPanel
            title="Recent Requests"
            description="Latest client requests."
            href="/admin/requests"
            hrefLabel="View all"
          >
            {dashboard.recentRequests.length === 0 ? (
              <EmptyPanel message="No recent requests." />
            ) : (
              <div className="divide-y divide-slate-100">
                {dashboard.recentRequests.map((request) => (
                  <div
                    key={request.requestId}
                    className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getRequestStatusClasses(
                            request.status,
                          )}`}
                        >
                          {formatStatus(request.status)}
                        </span>

                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getPriorityClasses(
                            request.priority,
                          )}`}
                        >
                          {request.priority}
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        {formatRequestType(request.requestType)}
                      </p>

                      <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {request.message || "No message provided"}
                      </p>

                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {request.userId}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-xs text-slate-400">
                        {formatRelativeTime(request.createdAt)}
                      </p>

                      <Link
                        href="/admin/requests"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
                      >
                        Review
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </DashboardPanel>

          {/* Projects */}
          <DashboardPanel
            title="Recent Projects"
            description="Latest projects and inquiries."
            href="/admin/projects"
            hrefLabel="View all"
          >
            {dashboard.recentProjects.length === 0 ? (
              <EmptyPanel message="No recent projects." />
            ) : (
              <div className="divide-y divide-slate-100">
                {dashboard.recentProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getProjectStatusClasses(
                            project.status,
                          )}`}
                        >
                          {formatProjectStatus(project.status)}
                        </span>

                        {project.budget && (
                          <span className="text-xs font-medium text-slate-500">
                            {project.budget}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm font-semibold text-slate-900">
                        {project.message || "No project description."}
                      </p>

                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {project.userId}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-xs text-slate-400">
                        {formatRelativeTime(project.createdAt)}
                      </p>

                      <Link
                        href={`/admin/clients/${project.userId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
                      >
                        Open
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </DashboardPanel>
        </section>

        {/* Activity */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-950">
                Recent Activity
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Latest changes across your admin system.
              </p>
            </div>
          </div>

          {dashboard.recentActivity.length === 0 ? (
            <div className="mt-5">
              <EmptyPanel message="No recent activity." />
            </div>
          ) : (
            <div className="mt-5">
              <div className="space-y-4">
                {dashboard.recentActivity.map((activity) => {
                  const content = (
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                        <ActivityIcon type={activity.type} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {activity.title}
                            </p>

                            <p className="mt-0.5 text-sm text-slate-500">
                              {activity.description}
                            </p>
                          </div>

                          <span className="shrink-0 text-xs text-slate-400">
                            {formatRelativeTime(activity.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );

                  return activity.href ? (
                    <Link
                      key={activity.id}
                      href={activity.href}
                      className="block rounded-xl p-2 transition hover:bg-slate-50"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div key={activity.id} className="p-2">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Supporting Components                                                      */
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
      <div className="flex items-start justify-between gap-3">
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

const AttentionRow = ({
  label,
  value,
  href,
  accent,
}: {
  label: string;
  value: number;
  href: string;
  accent: "amber" | "red" | "blue" | "violet";
}) => {
  const accentClasses = {
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
  };

  return (
    <Link
      href={href}
      className="group flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:border-slate-300 hover:bg-slate-50"
    >
      <span className="text-sm font-medium text-slate-700">{label}</span>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${accentClasses[accent]}`}
        >
          {value}
        </span>

        <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
      </div>
    </Link>
  );
};

const PipelineRow = ({ label, value }: { label: string; value: number }) => {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-slate-600">{label}</span>

        <span className="text-sm font-semibold text-slate-900">{value}</span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-800 transition-all"
          style={{
            width: `${Math.min(value * 8, 100)}%`,
          }}
        />
      </div>
    </div>
  );
};

const DashboardPanel = ({
  title,
  description,
  href,
  hrefLabel,
  children,
}: {
  title: string;
  description: string;
  href: string;
  hrefLabel: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-950">{title}</h2>

          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>

        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-slate-950"
        >
          {hrefLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-5">{children}</div>
    </div>
  );
};

const EmptyPanel = ({ message }: { message: string }) => {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center">
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
};

const ActivityIcon = ({ type }: { type: ActivityItem["type"] }) => {
  switch (type) {
    case "project-created":
      return <BriefcaseBusiness className="h-4 w-4" />;

    case "request-created":
      return <AlertCircle className="h-4 w-4" />;

    case "request-updated":
      return <CheckCircle2 className="h-4 w-4" />;

    case "client-updated":
      return <Users className="h-4 w-4" />;

    default:
      return <Clock3 className="h-4 w-4" />;
  }
};

export default Home;
