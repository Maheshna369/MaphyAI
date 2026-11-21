"use client";

import axios from "axios";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Activity,
  ArrowDownAZ,
  ArrowUpAZ,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Clipboard,
  Download,
  ExternalLink,
  Filter,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface Client {
  userId: string;
  hubspotContactId: string;
  name: string;
  email: string;
  phoneNumber: {
    country: string;
    countryCode: string;
    number: string;
    fullNumber: string;
  };
  createdAt: string | Date;
  updatedAt: string | Date;
}

type SortField = "name" | "email" | "createdAt" | "updatedAt";
type SortDirection = "asc" | "desc";
type CompletenessFilter = "all" | "complete" | "incomplete";

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

const formatDate = (value: string | Date) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const formatDateTime = (value: string | Date) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const getInitials = (name: string) => {
  if (!name?.trim()) return "CL";

  const parts = name.trim().split(/\s+/);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const getProfileCompleteness = (client: Client) => {
  const fields = [
    client.name,
    client.email,
    client.userId,
    client.hubspotContactId,
    client.phoneNumber?.country,
    client.phoneNumber?.countryCode,
    client.phoneNumber?.number,
    client.phoneNumber?.fullNumber,
  ];

  const completed = fields.filter(
    (field) => typeof field === "string" && field.trim() !== "",
  ).length;

  return Math.round((completed / fields.length) * 100);
};

const isRecentlyAdded = (client: Client) => {
  const created = new Date(client.createdAt).getTime();

  if (Number.isNaN(created)) return false;

  const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;

  return created >= thirtyDaysAgo;
};

const escapeCsvValue = (value: unknown) => {
  const stringValue = String(value ?? "");

  return `"${stringValue.replace(/"/g, '""')}"`;
};

const AllClients = () => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const pathname = usePathname();
  const [loading, setLoading] = useState<boolean>(false);
  const [clients, setClients] = useState<Client[]>([]);

  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [completenessFilter, setCompletenessFilter] =
    useState<CompletenessFilter>("all");

  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const [showFilters, setShowFilters] = useState(false);

  const fetchClients = useCallback(async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${backendUri}/api/admin/clients`, {
        withCredentials: true,
      });

      const data = response.data;

      if (response.status === 200 && data.success) {
        setClients(Array.isArray(data.clients) ? data.clients : []);

        // Don't show a success toast every time the admin opens/refreshes
        // the page. That's UI spam masquerading as feedback.
      } else {
        toast.info(data.message || "Unable to fetch clients.");
      }
    } catch (error) {
      console.error("Error fetching clients:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Error while fetching clients. Please try again later.",
        );
      } else {
        toast.error("Error while fetching clients. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  }, [backendUri]);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  /*
   * Derived statistics
   */
  const totalClients = clients.length;

  const recentlyAdded = useMemo(
    () => clients.filter(isRecentlyAdded).length,
    [clients],
  );

  const completeProfiles = useMemo(
    () =>
      clients.filter((client) => getProfileCompleteness(client) === 100).length,
    [clients],
  );

  const countriesCount = useMemo(() => {
    return new Set(
      clients
        .map((client) => client.phoneNumber?.country?.trim())
        .filter(Boolean),
    ).size;
  }, [clients]);

  /*
   * Country options
   */
  const countries = useMemo(() => {
    return Array.from(
      new Set(
        clients
          .map((client) => client.phoneNumber?.country?.trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b));
  }, [clients]);

  /*
   * Search + filters + sorting
   */
  const filteredClients = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const result = clients.filter((client) => {
      const searchableContent = [
        client.name,
        client.email,
        client.userId,
        client.hubspotContactId,
        client.phoneNumber?.country,
        client.phoneNumber?.countryCode,
        client.phoneNumber?.number,
        client.phoneNumber?.fullNumber,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedSearch === "" || searchableContent.includes(normalizedSearch);

      const matchesCountry =
        countryFilter === "all" ||
        client.phoneNumber?.country === countryFilter;

      const completeness = getProfileCompleteness(client);

      const matchesCompleteness =
        completenessFilter === "all" ||
        (completenessFilter === "complete" && completeness === 100) ||
        (completenessFilter === "incomplete" && completeness < 100);

      return matchesSearch && matchesCountry && matchesCompleteness;
    });

    result.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;

        case "email":
          comparison = a.email.localeCompare(b.email);
          break;

        case "createdAt":
          comparison =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;

        case "updatedAt":
          comparison =
            new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
          break;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [
    clients,
    search,
    countryFilter,
    completenessFilter,
    sortField,
    sortDirection,
  ]);

  /*
   * Pagination
   */
  const totalPages = Math.max(1, Math.ceil(filteredClients.length / pageSize));

  const paginatedClients = useMemo(() => {
    const start = (page - 1) * pageSize;

    return filteredClients.slice(start, start + pageSize);
  }, [filteredClients, page, pageSize]);

  const pageStart =
    filteredClients.length === 0 ? 0 : (page - 1) * pageSize + 1;

  const pageEnd = Math.min(page * pageSize, filteredClients.length);

  const visibleIds = paginatedClients.map((client) => client.userId);

  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));

  /*
   * Keep pagination valid after filters change.
   */
  useEffect(() => {
    setPage(1);
  }, [search, countryFilter, completenessFilter, pageSize]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  /*
   * Selection
   */
  const toggleClientSelection = (userId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);

      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }

      return next;
    });
  };

  const toggleSelectAllVisible = () => {
    setSelectedIds((current) => {
      const next = new Set(current);

      if (allVisibleSelected) {
        visibleIds.forEach((id) => next.delete(id));
      } else {
        visibleIds.forEach((id) => next.add(id));
      }

      return next;
    });
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  /*
   * Sorting
   */
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  /*
   * Clipboard
   */
  const copyToClipboard = async (value: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(successMessage);
    } catch (error) {
      console.error("Clipboard error:", error);
      toast.error("Could not copy to clipboard.");
    }
  };

  const copySelectedEmails = async () => {
    const emails = clients
      .filter((client) => selectedIds.has(client.userId))
      .map((client) => client.email)
      .filter(Boolean);

    if (emails.length === 0) {
      toast.info("No clients selected.");
      return;
    }

    await copyToClipboard(
      emails.join(", "),
      `${emails.length} email${emails.length > 1 ? "s" : ""} copied.`,
    );
  };

  /*
   * CSV export
   */
  const exportClients = () => {
    const source =
      selectedIds.size > 0
        ? clients.filter((client) => selectedIds.has(client.userId))
        : filteredClients;

    if (source.length === 0) {
      toast.info("There are no clients to export.");
      return;
    }

    const headers = [
      "User ID",
      "HubSpot Contact ID",
      "Name",
      "Email",
      "Country",
      "Country Code",
      "Phone Number",
      "Full Number",
      "Profile Completeness",
      "Created At",
      "Updated At",
    ];

    const rows = source.map((client) => [
      client.userId,
      client.hubspotContactId,
      client.name,
      client.email,
      client.phoneNumber?.country,
      client.phoneNumber?.countryCode,
      client.phoneNumber?.number,
      client.phoneNumber?.fullNumber,
      `${getProfileCompleteness(client)}%`,
      new Date(client.createdAt).toISOString(),
      new Date(client.updatedAt).toISOString(),
    ]);

    const csv = [
      headers.map(escapeCsvValue).join(","),
      ...rows.map((row) => row.map(escapeCsvValue).join(",")),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `clients-${new Date().toISOString().slice(0, 10)}.csv`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);

    toast.success(
      `${source.length} client${
        source.length > 1 ? "s" : ""
      } exported successfully.`,
    );
  };

  /*
   * Reset filters
   */
  const resetFilters = () => {
    setSearch("");
    setCountryFilter("all");
    setCompletenessFilter("all");
    setSortField("createdAt");
    setSortDirection("desc");
    setPage(1);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    countryFilter !== "all" ||
    completenessFilter !== "all";

  /*
   * Sort icon
   */
  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ChevronsUpDown size={14} />;
    }

    return sortDirection === "asc" ? (
      <ArrowUpAZ size={14} />
    ) : (
      <ArrowDownAZ size={14} />
    );
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-900  maphy:bg-[#09090b]  maphy:text-slate-100">
      <div className="mx-auto w-full max-w-450 px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600  maphy:text-indigo-400">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              Client management
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              All Clients
            </h1>

            <p className="mt-1 max-w-2xl text-sm text-slate-500  maphy:text-slate-400">
              Manage your client directory, inspect contact details, and export
              CRM-ready data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedIds.size > 0 && (
              <>
                <button
                  type="button"
                  onClick={copySelectedEmails}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-200  maphy:hover:bg-zinc-800"
                >
                  <Clipboard size={16} />
                  Copy emails
                </button>

                <button
                  type="button"
                  onClick={exportClients}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800  maphy:bg-white  maphy:text-slate-900  maphy:hover:bg-slate-100"
                >
                  <Download size={16} />
                  Export
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowFilters((current) => !current)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium shadow-sm transition ${
                showFilters || hasActiveFilters
                  ? "border-indigo-200 bg-indigo-50 text-indigo-700  maphy:border-indigo-900/60  maphy:bg-indigo-950/40  maphy:text-indigo-300"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-200  maphy:hover:bg-zinc-800"
              }`}
            >
              <SlidersHorizontal size={16} />
              Filters
              {hasActiveFilters && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[11px] font-semibold text-white">
                  {(search.trim() ? 1 : 0) +
                    (countryFilter !== "all" ? 1 : 0) +
                    (completenessFilter !== "all" ? 1 : 0)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={fetchClients}
              disabled={loading}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-200  maphy:hover:bg-zinc-800"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm  maphy:border-zinc-800  maphy:bg-zinc-900">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Total clients
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {totalClients}
                </p>
              </div>
              <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600  maphy:bg-zinc-800  maphy:text-zinc-300">
                <Users size={18} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500  maphy:text-zinc-400">
              {filteredClients.length} currently visible
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm  maphy:border-zinc-800  maphy:bg-zinc-900">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  New · 30 days
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {recentlyAdded}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600  maphy:bg-emerald-950/30  maphy:text-emerald-400">
                <Activity size={18} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500  maphy:text-zinc-400">
              Recently registered clients
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm  maphy:border-zinc-800  maphy:bg-zinc-900">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Complete profiles
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {completeProfiles}
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600  maphy:bg-blue-950/30  maphy:text-blue-400">
                <CheckCircle2 size={18} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500  maphy:text-zinc-400">
              {totalClients
                ? Math.round((completeProfiles / totalClients) * 100)
                : 0}
              % of your client base
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm  maphy:border-zinc-800  maphy:bg-zinc-900">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Countries
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {countriesCount}
                </p>
              </div>
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600  maphy:bg-violet-950/30  maphy:text-violet-400">
                <MapPin size={18} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500  maphy:text-zinc-400">
              Based on client phone data
            </p>
          </div>
        </div>

        {/* Search + filters */}
        <div className="mb-5 rounded-2xl border border-slate-200 bg-white shadow-sm  maphy:border-zinc-800  maphy:bg-zinc-900">
          <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, phone, user ID or HubSpot ID..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-500/10  maphy:border-zinc-800  maphy:bg-zinc-950  maphy:focus:border-indigo-700  maphy:focus:bg-zinc-950"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700  maphy:hover:bg-zinc-800  maphy:hover:text-zinc-200"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={sortField}
                  onChange={(e) => setSortField(e.target.value as SortField)}
                  className="h-11 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-9 text-sm font-medium text-slate-700 outline-none transition hover:bg-slate-50 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/10  maphy:border-zinc-800  maphy:bg-zinc-950  maphy:text-zinc-200  maphy:hover:bg-zinc-900"
                >
                  <option value="createdAt">Created date</option>
                  <option value="updatedAt">Updated date</option>
                  <option value="name">Name</option>
                  <option value="email">Email</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setSortDirection((current) =>
                    current === "asc" ? "desc" : "asc",
                  )
                }
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50  maphy:border-zinc-800  maphy:bg-zinc-950  maphy:text-zinc-200  maphy:hover:bg-zinc-900"
                title={`Sort ${sortDirection === "asc" ? "descending" : "ascending"}`}
              >
                {sortDirection === "asc" ? (
                  <ArrowUpAZ size={16} />
                ) : (
                  <ArrowDownAZ size={16} />
                )}
                <span className="hidden sm:inline">
                  {sortDirection === "asc" ? "Ascending" : "Descending"}
                </span>
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="border-t border-slate-200 p-4  maphy:border-zinc-800">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Country
                  </label>

                  <div className="relative">
                    <select
                      value={countryFilter}
                      onChange={(e) => setCountryFilter(e.target.value)}
                      className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm outline-none focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/10  maphy:border-zinc-800  maphy:bg-zinc-950"
                    >
                      <option value="all">All countries</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Profile
                  </label>

                  <div className="relative">
                    <select
                      value={completenessFilter}
                      onChange={(e) =>
                        setCompletenessFilter(
                          e.target.value as CompletenessFilter,
                        )
                      }
                      className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm outline-none focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/10  maphy:border-zinc-800  maphy:bg-zinc-950"
                    >
                      <option value="all">All profiles</option>
                      <option value="complete">Complete only</option>
                      <option value="incomplete">Incomplete only</option>
                    </select>

                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4  maphy:border-zinc-800">
                  <p className="text-xs text-slate-500  maphy:text-zinc-400">
                    {filteredClients.length} result
                    {filteredClients.length !== 1 ? "s" : ""} match your current
                    filters.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700  maphy:text-indigo-400"
                  >
                    <Filter size={13} />
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Selection toolbar */}
        {selectedIds.size > 0 && (
          <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between  maphy:border-indigo-900/50  maphy:bg-indigo-950/20">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Check size={15} />
              </div>

              <div>
                <p className="text-sm font-semibold text-indigo-900  maphy:text-indigo-200">
                  {selectedIds.size} client
                  {selectedIds.size > 1 ? "s" : ""} selected
                </p>
                <p className="text-xs text-indigo-700/70  maphy:text-indigo-300/70">
                  Bulk actions are available above.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={clearSelection}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900  maphy:text-indigo-300"
            >
              <X size={14} />
              Clear selection
            </button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm  maphy:border-zinc-800  maphy:bg-zinc-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-262.5 text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80  maphy:border-zinc-800  maphy:bg-zinc-950/70">
                  <th className="w-12 px-4 py-3">
                    <button
                      type="button"
                      onClick={toggleSelectAllVisible}
                      className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                        allVisibleSelected
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-300 bg-white hover:border-indigo-400  maphy:border-zinc-700  maphy:bg-zinc-900"
                      }`}
                      aria-label="Select all visible clients"
                    >
                      {allVisibleSelected && <Check size={13} />}
                    </button>
                  </th>

                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort("name")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800  maphy:text-zinc-400  maphy:hover:text-zinc-100"
                    >
                      Client
                      <SortIcon field="name" />
                    </button>
                  </th>

                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort("email")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800  maphy:text-zinc-400  maphy:hover:text-zinc-100"
                    >
                      Contact
                      <SortIcon field="email" />
                    </button>
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500  maphy:text-zinc-400">
                    Location
                  </th>

                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500  maphy:text-zinc-400">
                    Profile
                  </th>

                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort("createdAt")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800  maphy:text-zinc-400  maphy:hover:text-zinc-100"
                    >
                      Joined
                      <SortIcon field="createdAt" />
                    </button>
                  </th>

                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort("updatedAt")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800  maphy:text-zinc-400  maphy:hover:text-zinc-100"
                    >
                      Updated
                      <SortIcon field="updatedAt" />
                    </button>
                  </th>

                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500  maphy:text-zinc-400">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100  maphy:divide-zinc-800">
                {loading ? (
                  Array.from({ length: 7 }).map((_, index) => (
                    <tr key={index}>
                      <td colSpan={8} className="px-4 py-5">
                        <div className="animate-pulse flex items-center gap-4">
                          <div className="h-5 w-5 rounded bg-slate-200  maphy:bg-zinc-800" />
                          <div className="flex flex-1 items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-slate-200  maphy:bg-zinc-800" />
                            <div className="space-y-2">
                              <div className="h-3 w-36 rounded bg-slate-200  maphy:bg-zinc-800" />
                              <div className="h-3 w-24 rounded bg-slate-100  maphy:bg-zinc-800/70" />
                            </div>
                          </div>
                          <div className="hidden h-3 w-48 rounded bg-slate-200  maphy:bg-zinc-800 lg:block" />
                          <div className="hidden h-3 w-28 rounded bg-slate-200  maphy:bg-zinc-800 lg:block" />
                          <div className="h-8 w-20 rounded bg-slate-200  maphy:bg-zinc-800" />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : paginatedClients.length > 0 ? (
                  paginatedClients.map((client) => {
                    const completeness = getProfileCompleteness(client);
                    const selected = selectedIds.has(client.userId);
                    const recent = isRecentlyAdded(client);

                    return (
                      <tr
                        key={client.userId}
                        className={`group transition ${
                          selected
                            ? "bg-indigo-50/60  maphy:bg-indigo-950/10"
                            : "hover:bg-slate-50/80  maphy:hover:bg-zinc-950/50"
                        }`}
                      >
                        <td className="px-4 py-4 align-middle">
                          <button
                            type="button"
                            onClick={() => toggleClientSelection(client.userId)}
                            className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                              selected
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-slate-300 bg-white hover:border-indigo-400  maphy:border-zinc-700  maphy:bg-zinc-900"
                            }`}
                            aria-label={`Select ${client.name}`}
                          >
                            {selected && <Check size={13} />}
                          </button>
                        </td>

                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() => setSelectedClient(client)}
                            className="flex items-center gap-3 text-left"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl `bg-linear-to-br from-slate-800 to-slate-950 text-xs font-bold text-white shadow-sm  maphy:from-zinc-700  maphy:to-black">
                              {getInitials(client.name)}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="cursor-pointer max-w-52.5 truncate text-sm font-semibold text-slate-900  maphy:text-zinc-100">
                                  {client.name || "Unnamed client"}
                                </p>

                                {recent && (
                                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700  maphy:bg-emerald-950/30  maphy:text-emerald-400">
                                    NEW
                                  </span>
                                )}
                              </div>

                              <p className="mt-0.5 max-w-52.5 truncate font-mono text-[11px] text-slate-400">
                                {client.userId}
                              </p>
                            </div>
                          </button>
                        </td>

                        <td className="px-4 py-4">
                          <div className="space-y-1.5">
                            <a
                              href={`mailto:${client.email}`}
                              onClick={(e) => e.stopPropagation()}
                              className="flex max-w-57.5 items-center gap-2 truncate text-sm text-slate-700 transition hover:text-indigo-600  maphy:text-zinc-300  maphy:hover:text-indigo-400"
                            >
                              <Mail
                                size={14}
                                className="shrink-0 text-slate-400"
                              />
                              <span className="truncate">{client.email}</span>
                            </a>

                            <a
                              href={`tel:${client.phoneNumber?.fullNumber || client.phoneNumber?.number || ""}`}
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600  maphy:text-zinc-400  maphy:hover:text-indigo-400"
                            >
                              <Phone size={13} className="shrink-0" />
                              <span>
                                {client.phoneNumber?.fullNumber ||
                                  client.phoneNumber?.number ||
                                  "No phone number"}
                              </span>
                            </a>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <MapPin size={15} className="text-slate-400" />

                            <div>
                              <p className="text-sm font-medium text-slate-700  maphy:text-zinc-300">
                                {client.phoneNumber?.country || "Unknown"}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {client.phoneNumber?.countryCode || "—"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="w-33.75">
                            <div className="mb-1.5 flex items-center justify-between">
                              <span className="text-xs font-medium text-slate-600  maphy:text-zinc-300">
                                {completeness}%
                              </span>

                              {completeness === 100 ? (
                                <CheckCircle2
                                  size={14}
                                  className="text-emerald-500"
                                />
                              ) : (
                                <span className="text-[10px] text-slate-400">
                                  Incomplete
                                </span>
                              )}
                            </div>

                            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100  maphy:bg-zinc-800">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  completeness === 100
                                    ? "bg-emerald-500"
                                    : completeness >= 70
                                      ? "bg-indigo-500"
                                      : "bg-amber-500"
                                }`}
                                style={{ width: `${completeness}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-sm text-slate-700  maphy:text-zinc-300">
                            <CalendarDays
                              size={14}
                              className="text-slate-400"
                            />
                            {formatDate(client.createdAt)}
                          </div>
                        </td>

                        <td className="px-4 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-600  maphy:text-zinc-400">
                            {formatDate(client.updatedAt)}
                          </div>
                        </td>

                        <td className="px-4 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedClient(client)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 opacity-80 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:opacity-100  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-200  maphy:hover:bg-zinc-800"
                          >
                            View
                            <ExternalLink size={13} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={8}>
                      <div className="flex min-h-90 flex-col items-center justify-center px-6 text-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400  maphy:bg-zinc-800  maphy:text-zinc-500">
                          {hasActiveFilters ? (
                            <Search size={24} />
                          ) : (
                            <Users size={24} />
                          )}
                        </div>

                        <h3 className="text-sm font-semibold text-slate-900  maphy:text-zinc-100">
                          {hasActiveFilters
                            ? "No clients match your filters"
                            : "No clients yet"}
                        </h3>

                        <p className="mt-1 max-w-sm text-sm text-slate-500  maphy:text-zinc-400">
                          {hasActiveFilters
                            ? "Try changing your search or clearing one of the active filters."
                            : "Clients will appear here once they are registered through your contact flow."}
                        </p>

                        {hasActiveFilters && (
                          <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800  maphy:bg-white  maphy:text-slate-900  maphy:hover:bg-slate-100"
                          >
                            Clear filters
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-4 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between  maphy:border-zinc-800">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500  maphy:text-zinc-400">
              <span>
                Showing{" "}
                <strong className="font-semibold text-slate-700  maphy:text-zinc-200">
                  {pageStart}
                </strong>{" "}
                to{" "}
                <strong className="font-semibold text-slate-700  maphy:text-zinc-200">
                  {pageEnd}
                </strong>{" "}
                of{" "}
                <strong className="font-semibold text-slate-700  maphy:text-zinc-200">
                  {filteredClients.length}
                </strong>
              </span>

              <span className="hidden h-4 w-px bg-slate-200 sm:block  maphy:bg-zinc-800" />

              <label className="flex items-center gap-2">
                Per page
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-300  maphy:border-zinc-800  maphy:bg-zinc-950  maphy:text-zinc-200"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-300  maphy:hover:bg-zinc-800"
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .filter((pageNumber) => {
                  return (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    Math.abs(pageNumber - page) <= 1
                  );
                })
                .map((pageNumber, index, visiblePages) => {
                  const previous = visiblePages[index - 1];
                  const showEllipsis = previous && pageNumber - previous > 1;

                  return (
                    <React.Fragment key={pageNumber}>
                      {showEllipsis && (
                        <span className="flex h-9 w-9 items-center justify-center text-xs text-slate-400">
                          ...
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setPage(pageNumber)}
                        className={`h-9 min-w-9 rounded-lg border px-2 text-xs font-semibold transition ${
                          page === pageNumber
                            ? "border-slate-900 bg-slate-900 text-white  maphy:border-white  maphy:bg-white  maphy:text-slate-900"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-300  maphy:hover:bg-zinc-800"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                type="button"
                disabled={page === totalPages}
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-300  maphy:hover:bg-zinc-800"
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Client detail drawer */}
      {selectedClient && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close client details"
            onClick={() => setSelectedClient(null)}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />

          <aside className="absolute right-0 top-0 flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-2xl  maphy:border-zinc-800  maphy:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5  maphy:border-zinc-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                  Client profile
                </p>
                <h2 className="mt-1 text-lg font-semibold">
                  {selectedClient.name || "Unnamed client"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700  maphy:hover:bg-zinc-800  maphy:hover:text-zinc-200"
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-slate-800 to-black text-lg font-bold text-white">
                  <Link href={`${pathname}/${selectedClient.userId}`}>
                    {getInitials(selectedClient.name)}
                  </Link>
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-xl font-semibold hover:underline">
                    <Link href={`${pathname}/${selectedClient.userId}`}>
                      {selectedClient.name}
                    </Link>
                  </h3>

                  <p className="mt-1 truncate text-sm text-slate-500  maphy:text-zinc-400">
                    {selectedClient.email}
                  </p>

                  {isRecentlyAdded(selectedClient) && (
                    <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700  maphy:bg-emerald-950/30  maphy:text-emerald-400">
                      New client
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-200 p-4  maphy:border-zinc-800">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Contact information
                    </p>
                    <Mail size={15} className="text-slate-400" />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-400">Email</p>
                      <a
                        href={`mailto:${selectedClient.email}`}
                        className="mt-1 block break-all text-sm font-medium text-slate-800 hover:text-indigo-600  maphy:text-zinc-200  maphy:hover:text-indigo-400"
                      >
                        {selectedClient.email || "—"}
                      </a>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <a
                        href={`tel:${selectedClient.phoneNumber?.fullNumber || ""}`}
                        className="mt-1 block text-sm font-medium text-slate-800 hover:text-indigo-600  maphy:text-zinc-200  maphy:hover:text-indigo-400"
                      >
                        {selectedClient.phoneNumber?.fullNumber || "—"}
                      </a>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Country</p>
                      <p className="mt-1 text-sm font-medium">
                        {selectedClient.phoneNumber?.country || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4  maphy:border-zinc-800">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    System identifiers
                  </p>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-400">User ID</p>
                      <p className="mt-1 break-all font-mono text-xs text-slate-700  maphy:text-zinc-300">
                        {selectedClient.userId}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        HubSpot Contact ID
                      </p>
                      <p className="mt-1 break-all font-mono text-xs text-slate-700  maphy:text-zinc-300">
                        {selectedClient.hubspotContactId || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4  maphy:border-zinc-800">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Profile completeness
                    </p>

                    <span className="text-sm font-semibold">
                      {getProfileCompleteness(selectedClient)}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100  maphy:bg-zinc-800">
                    <div
                      className={`h-full rounded-full ${
                        getProfileCompleteness(selectedClient) === 100
                          ? "bg-emerald-500"
                          : getProfileCompleteness(selectedClient) >= 70
                            ? "bg-indigo-500"
                            : "bg-amber-500"
                      }`}
                      style={{
                        width: `${getProfileCompleteness(selectedClient)}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4  maphy:border-zinc-800">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Activity
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CalendarDays
                        size={16}
                        className="mt-0.5 text-slate-400"
                      />
                      <div>
                        <p className="text-xs text-slate-400">Created</p>
                        <p className="mt-1 text-sm font-medium">
                          {formatDateTime(selectedClient.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Activity size={16} className="mt-0.5 text-slate-400" />
                      <div>
                        <p className="text-xs text-slate-400">Last updated</p>
                        <p className="mt-1 text-sm font-medium">
                          {formatDateTime(selectedClient.updatedAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 p-4  maphy:border-zinc-800">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${selectedClient.email}`}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800  maphy:bg-white  maphy:text-slate-900  maphy:hover:bg-slate-100"
                >
                  <Mail size={15} />
                  Email
                </a>

                <a
                  href={`tel:${selectedClient.phoneNumber?.fullNumber || ""}`}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50  maphy:border-zinc-800  maphy:bg-zinc-900  maphy:text-zinc-200  maphy:hover:bg-zinc-800"
                >
                  <Phone size={15} />
                  Call
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default AllClients;
