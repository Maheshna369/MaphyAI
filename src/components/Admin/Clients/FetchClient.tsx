"use client";

import axios from "axios";
import React, {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import "react-phone-number-input/style.css";
import PhoneInput, {
  parsePhoneNumber,
  isValidPhoneNumber,
} from "react-phone-number-input";
import { Phone } from "lucide-react";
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
  };
  source: string;
  status: STATUS;
  createdAt: string | Date;
  updatedAt: string | Date;
}

interface Client {
  userId: string;
  hubspotContactId: string;
  name: string;
  email: string;
  phoneNumber?: {
    country: string;
    countryCode: string;
    number: string;
    fullNumber: string;
  };
  createdAt: string | Date;
  updatedAt: string | Date;
  leads: Lead[];
}

interface Props {
  userId: string;
}

interface ClientResponse {
  success: boolean;
  message?: string;
  user?: Omit<Client, "leads">;
  leads?: Lead[];
}

interface UpdateClientResponse {
  success: boolean;
  message?: string;
  user?: Partial<Client>;
}

interface UpdateLeadResponse {
  success: boolean;
  message?: string;
  lead?: Partial<Lead>;
}

interface LeadDraft {
  budget: string;
  timeline: {
    timelineValue: string;
    timelineUnit: TIMELINEUNIT;
  };

  status: STATUS;
}

const STATUS_OPTIONS: Array<{
  value: STATUS;
  label: string;
}> = [
  { value: "new-inquiry", label: "New inquiry" },
  { value: "discovery", label: "Discovery" },
  { value: "proposal-sent", label: "Proposal sent" },
  { value: "negotiation", label: "Negotiation" },
  { value: "awaiting-decision", label: "Awaiting decision" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

const SERVICE_LABELS: Record<SERVICE_TYPES, string> = {
  business_website: "Business Website",
  ai_chatbot_integration: "AI Chatbot",
  custom_web_application: "Custom Web App",
  website_redesign: "Website Redesign",
  ecommerce_website: "E-commerce",
  not_sure: "Not Sure",
};

const STATUS_STYLES: Record<STATUS, string> = {
  "new-inquiry": "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200",
  discovery: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200",
  "proposal-sent":
    "bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-200",
  negotiation: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200",
  "awaiting-decision":
    "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-200",
  won: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  lost: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
};

const EMPTY_VALUE_LABEL = "Not set";

function formatDate(value?: string | Date | null) {
  if (!value) return EMPTY_VALUE_LABEL;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return EMPTY_VALUE_LABEL;
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getInitials(name?: string) {
  if (!name?.trim()) return "?";

  const parts = name.trim().split(/\s+/);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function isAbortError(error: unknown) {
  return (
    axios.isCancel(error) ||
    (error instanceof Error &&
      (error.name === "CanceledError" || error.name === "AbortError"))
  );
}

function getErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || fallback;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

const FetchClient: React.FC<Props> = ({ userId }) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;

  const [client, setClient] = useState<Client | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [clientEditing, setClientEditing] = useState(false);
  const [savingClient, setSavingClient] = useState(false);

  const [clientDraft, setClientDraft] = useState({
    name: "",
    email: "",
    phoneNumber: "",
  });

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const fetchClient = useCallback(
    async (options?: { isRefresh?: boolean; signal?: AbortSignal }) => {
      const isRefresh = options?.isRefresh ?? false;
      const signal = options?.signal;

      if (!backendUri) {
        toast.error("Backend URL is not configured.");
        setLoading(false);
        return;
      }

      if (!userId) {
        toast.error("Client ID is missing.");
        setLoading(false);
        return;
      }

      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await axios.get<ClientResponse>(
          `${backendUri}/api/admin/client`,
          {
            params: { userId },
            withCredentials: true,
            signal,
          },
        );

        const data = response.data;

        if (response.status !== 200 || !data.success || !data.user) {
          throw new Error(data.message || "Unable to fetch client.");
        }

        const normalizedClient: Client = {
          ...data.user,
          leads: Array.isArray(data.leads) ? data.leads : [],
        };

        setClient(normalizedClient);

        setClientDraft({
          name: normalizedClient.name ?? "",
          email: normalizedClient.email ?? "",
          phoneNumber: normalizedClient.phoneNumber?.fullNumber ?? "",
        });

        setSelectedLeadId((currentLeadId) => {
          if (
            currentLeadId &&
            normalizedClient.leads.some((lead) => lead.id === currentLeadId)
          ) {
            return currentLeadId;
          }

          return normalizedClient.leads[0]?.id ?? null;
        });
      } catch (error) {
        if (isAbortError(error)) {
          return;
        }

        console.error("Error fetching client:", error);

        toast.error(
          getErrorMessage(
            error,
            "Error while fetching client. Please try again later.",
          ),
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUri, userId],
  );

  useEffect(() => {
    const controller = new AbortController();

    void fetchClient({
      isRefresh: false,
      signal: controller.signal,
    });

    return () => {
      controller.abort();
    };
  }, [fetchClient]);

  const selectedLead = useMemo(() => {
    if (!client || !selectedLeadId) {
      return null;
    }

    return client.leads.find((lead) => lead.id === selectedLeadId) ?? null;
  }, [client, selectedLeadId]);

  const handleEditClient = () => {
    if (!client) return;

    setClientDraft({
      name: client.name ?? "",
      email: client.email ?? "",
      phoneNumber: client.phoneNumber?.fullNumber ?? "",
    });

    setClientEditing(true);
  };

  const handleCancelClientEdit = () => {
    if (!client) return;

    setClientDraft({
      name: client.name ?? "",
      email: client.email ?? "",
      phoneNumber: client.phoneNumber?.fullNumber ?? "",
    });

    setClientEditing(false);
  };

  const handleSaveClient = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!backendUri || !client) return;

    const name = clientDraft.name.trim();
    const email = clientDraft.email.trim().toLowerCase();
    const phoneNumber = clientDraft.phoneNumber;

    // -----------------------------
    // Validation
    // -----------------------------

    if (name.length < 2) {
      toast.error("Name must contain at least 2 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Enter a valid email address.");
      return;
    }

    if (!phoneNumber) {
      toast.error("Phone number is required.");
      return;
    }

    if (!isValidPhoneNumber(phoneNumber)) {
      toast.error("Invalid number entered, please try again!");
      return;
    }

    // -----------------------------
    // Check for changes
    // -----------------------------

    const isNameChanged = name !== client.name;
    const isEmailChanged = email !== client.email;
    const isPhoneChanged = phoneNumber !== client.phoneNumber?.fullNumber;

    if (!isNameChanged && !isEmailChanged && !isPhoneChanged) {
      setClientEditing(false);

      toast.info("No changes detected. Change at least one field to update.");

      return;
    }

    try {
      setSavingClient(true);

      const parsedNumber = parsePhoneNumber(phoneNumber);

      if (!parsedNumber) {
        toast.error("Unable to parse phone number.");
        return;
      }

      const response = await axios.patch(
        `${backendUri}/api/admin/client/update`,
        {
          userId,
          name,
          email,
          phoneNumber: parsedNumber.number,
        },
        {
          withCredentials: true,
        },
      );

      const data = response.data;

      if (response.status !== 200) {
        toast.error(data?.message || "Unable to update client.");
        return;
      }

      if (!data.success) {
        toast.info(data.message || "Unable to update client.");
        return;
      }

      // Backend returns the updated user
      setClient((currentClient) => {
        if (!currentClient) return null;

        return {
          ...currentClient,
          ...(data.user ?? {}),
        };
      });

      // Keep draft synchronized with saved data
      setClientDraft((currentDraft) => ({
        ...currentDraft,
        name: data.user?.name ?? name,
        email: data.user?.email ?? email,
        phoneNumber: data.user?.phoneNumber?.fullNumber ?? parsedNumber.number,
      }));

      toast.success(data.message || "Client updated successfully.");

      setClientEditing(false);
    } catch (error) {
      console.error("Error while updating client:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Error while updating client.",
        );
      } else {
        toast.error("Error while updating client.");
      }
    } finally {
      setSavingClient(false);
    }
  };
  const updateLeadInState = (leadId: string, patch: Partial<Lead>) => {
    setClient((current) => {
      if (!current) return current;

      return {
        ...current,
        leads: current.leads.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                ...patch,
                updatedAt: new Date().toISOString(),
              }
            : lead,
        ),
      };
    });
  };

  if (loading) {
    return (
      <div className="min-h-125 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="animate-pulse space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-slate-200" />
            <div className="space-y-2">
              <div className="h-5 w-48 rounded bg-slate-200" />
              <div className="h-4 w-64 rounded bg-slate-200" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="h-24 rounded-xl bg-slate-100" />
            <div className="h-24 rounded-xl bg-slate-100" />
            <div className="h-24 rounded-xl bg-slate-100" />
          </div>

          <div className="h-72 rounded-xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex min-h-100 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold text-slate-500">
            ?
          </div>

          <h2 className="text-lg font-semibold text-slate-900">
            Client not available
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            The client could not be loaded. Check the client ID, authentication
            state, and backend response.
          </p>

          <button
            type="button"
            onClick={() => void fetchClient()}
            className="mt-5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Client management
          </p>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
            {client.name}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage contact details and project pipeline.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchClient()}
          disabled={refreshing}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Client profile */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                {getInitials(client.name)}
              </div>

              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-slate-950">
                  Client profile
                </h2>

                <p className="truncate text-sm text-slate-500">
                  {client.email}
                </p>
              </div>
            </div>

            {!clientEditing && (
              <button
                type="button"
                onClick={handleEditClient}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Edit details
              </button>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {clientEditing ? (
            <form onSubmit={handleSaveClient} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Full name
                  </span>

                  <input
                    type="text"
                    value={clientDraft.name}
                    onChange={(event) =>
                      setClientDraft((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    disabled={savingClient}
                    autoComplete="name"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Email
                  </span>

                  <input
                    type="email"
                    value={clientDraft.email}
                    onChange={(event) =>
                      setClientDraft((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    disabled={savingClient}
                    autoComplete="email"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Phone Number
                  </span>

                  <PhoneInput
                    international
                    defaultCountry="US"
                    value={clientDraft.phoneNumber}
                    countryCallingCodeEditable={true}
                    onChange={(phoneNumber) =>
                      setClientDraft((current) => ({
                        ...current,
                        phoneNumber: phoneNumber ?? "",
                      }))
                    }
                    disabled={savingClient}
                    placeholder="+1(555) 000-0000"
                    autoComplete="phone-number"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
                  />
                </label>
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCancelClientEdit}
                  disabled={savingClient}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={savingClient}
                  className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingClient ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <InfoItem label="Name" value={client.name} />

              <InfoItem label="Email" value={client.email} />

              <InfoItem
                label="Phone"
                value={
                  client.phoneNumber?.fullNumber ||
                  client.phoneNumber?.number ||
                  EMPTY_VALUE_LABEL
                }
              />

              <InfoItem
                label="Client since"
                value={formatDate(client.createdAt)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Client metadata */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Projects" value={String(client.leads.length)} />

        <StatCard
          label="HubSpot contact"
          value={
            client.hubspotContactId
              ? client.hubspotContactId
              : EMPTY_VALUE_LABEL
          }
          small
        />

        <StatCard
          label="Last updated"
          value={formatDate(client.updatedAt)}
          small
        />
      </div>

      {/* Projects */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-950">
                Projects & leads
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Update budget, timeline, and sales status for each project.
              </p>
            </div>

            <div className="text-sm text-slate-500">
              {client.leads.length}{" "}
              {client.leads.length === 1 ? "project" : "projects"}
            </div>
          </div>
        </div>

        {client.leads.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <h3 className="text-base font-semibold text-slate-900">
              No projects yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              This client exists, but no lead/project records are currently
              associated with them.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 p-5 lg:grid-cols-[280px_minmax(0,1fr)] sm:p-6">
            {/* Project selector */}
            <aside>
              <div className="sticky top-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Projects
                </p>

                <div className="space-y-2">
                  {client.leads.map((lead, index) => {
                    const active = selectedLeadId === lead.id;

                    return (
                      <button
                        key={lead.id}
                        type="button"
                        onClick={() => setSelectedLeadId(lead.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          active
                            ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                            : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-semibold ${
                                active ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Project {index + 1}
                            </p>

                            <p
                              className={`mt-1 truncate text-xs ${
                                active ? "text-slate-300" : "text-slate-500"
                              }`}
                            >
                              {lead.serviceTypes?.length
                                ? SERVICE_LABELS[lead.serviceTypes[0]]
                                : "General inquiry"}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                              active
                                ? "bg-white/10 text-slate-200"
                                : STATUS_STYLES[lead.status]
                            }`}
                          >
                            {lead.status}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Project editor */}
            <main className="min-w-0">
              {selectedLead ? (
                <LeadEditor
                  key={selectedLead.id}
                  lead={selectedLead}
                  backendUri={backendUri}
                  userId={client.userId}
                  onSaved={(updatedLead) =>
                    updateLeadInState(selectedLead.id, updatedLead)
                  }
                />
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
                  <p className="text-sm text-slate-500">
                    Select a project to edit it.
                  </p>
                </div>
              )}
            </main>
          </div>
        )}
      </div>
    </section>
  );
};

interface LeadEditorProps {
  lead: Lead;
  backendUri?: string;
  userId: string;
  onSaved: (lead: Partial<Lead>) => void;
}

const LeadEditor: React.FC<LeadEditorProps> = ({
  lead,
  backendUri,
  userId,
  onSaved,
}) => {
  const [draft, setDraft] = useState<LeadDraft>({
    budget: lead.budget ?? "",
    timeline: lead.timeline ?? {
      timelineValue: "",
      timelineUnit: "days",
    },
    status: lead.status,
  });

  const [saving, setSaving] = useState(false);
  const [client, setClient] = useState<Client | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const selectedLead = useMemo(() => {
    if (!client || !selectedLeadId) {
      return null;
    }

    return client.leads.find((lead) => lead.id === selectedLeadId) ?? null;
  }, [client, selectedLeadId]);
  const [showDeleteProjectModal, setShowDeleteProjectModal] =
    useState<boolean>(false);

  const [adminPassword, setAdminPassword] = useState("");
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [deletingProject, setDeletingProject] = useState(false);
  const hasChanges =
    draft.budget !== (lead.budget ?? "") ||
    draft.timeline.timelineValue !== (lead.timeline?.timelineValue ?? "") ||
    draft.timeline.timelineUnit !== (lead.timeline?.timelineUnit ?? "days") ||
    draft.status !== lead.status;

  const saveLead = async () => {
    if (!backendUri) {
      toast.error("Backend URL is not configured.");
      return;
    }

    if (!userId || !lead.id) {
      toast.error("Client or project ID is missing.");
      return;
    }

    if (!draft.status) {
      toast.error("Select a project status.");
      return;
    }

    if (draft.budget.trim().length > 0 && draft.budget.length > 200) {
      toast.error("Budget value is too long.");
      return;
    }

    if (
      draft.timeline.timelineValue?.trim().length > 0 &&
      draft.timeline?.timelineValue.length > 200
    ) {
      toast.error("Timeline value is too long.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        userId,
        leadId: lead.id,

        // Empty string means "remove this value" in the UI.
        budget: draft.budget.trim() || null,
        timeline: {
          timelineValue: draft.timeline?.timelineValue?.trim() || null,
          timelineUnit: draft.timeline?.timelineUnit || null,
        },
        status: draft.status,
      };

      const response = await axios.patch<UpdateLeadResponse>(
        `${backendUri}/api/admin/client/lead/update`,
        payload,
        {
          withCredentials: true,
        },
      );

      const data = response.data;

      if (response.status < 200 || response.status >= 300 || !data.success) {
        throw new Error(data.message || "Unable to update project.");
      }

      const serverLead = data.lead ?? {};

      const updatedLead: Partial<Lead> = {
        budget:
          serverLead.budget !== undefined ? serverLead.budget : payload.budget,

        timeline: {
          timelineValue:
            serverLead.timeline?.timelineValue ??
            payload.timeline.timelineValue ??
            "",
          timelineUnit:
            serverLead.timeline?.timelineUnit ??
            payload.timeline.timelineUnit ??
            ("days" as TIMELINEUNIT),
        },

        status:
          serverLead.status !== undefined ? serverLead.status : payload.status,

        updatedAt: serverLead.updatedAt ?? new Date().toISOString(),
      };

      setDraft({
        budget: String(updatedLead.budget ?? ""),
        timeline: updatedLead.timeline ?? {
          timelineValue: "",
          timelineUnit: "days",
        },
        status: updatedLead.status as STATUS,
      });

      onSaved(updatedLead);

      toast.success("Project updated.");
    } catch (error) {
      console.error("Error updating project:", error);

      toast.error(getErrorMessage(error, "Unable to update project."));
    } finally {
      setSaving(false);
    }
  };
  const handleDeleteProject = async () => {
    if (
      deleteConfirmation.trim().toUpperCase() !== "DELETE" ||
      !adminPassword.trim()
    ) {
      return;
    }

    try {
      setDeletingProject(true);

      const response = await axios.patch(
        `${backendUri}/api/admin/client/lead/delete`,
        {
          password: adminPassword,
          userId,
          leadId: selectedLeadId,
        },
        { withCredentials: true },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success) {
          setClient((client) => {
            if (!client) return null;
            return {
              ...client,
              leads: client?.leads.filter((lead) => lead.id !== selectedLeadId),
            };
          });
          setAdminPassword("");
          setDeleteConfirmation("");
          setShowDeleteProjectModal(false);
          toast.success(data.message);
        } else {
          toast.info(data.message);
          setAdminPassword("");
          setDeleteConfirmation("");
        }
      }
    } catch (error) {
      console.error("Error while deleting project:", error);
    } finally {
      setDeletingProject(false);
    }
  };
  return (
    <>
      <div className="space-y-6">
        {/* Project header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-semibold text-slate-950">
                Project details
              </h3>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[lead.status]}`}
              >
                {lead.status}
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Lead ID:{" "}
              <span className="font-mono text-xs text-slate-600">
                {lead.id}
              </span>
            </p>
          </div>

          <div className="text-left text-xs text-slate-400 sm:text-right">
            <p>Created {formatDate(lead.createdAt)}</p>
            <p className="mt-1">Updated {formatDate(lead.updatedAt)}</p>
          </div>
        </div>

        {/* Service types */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Requested services
          </label>

          <div className="flex flex-wrap gap-2">
            {lead.serviceTypes?.length ? (
              lead.serviceTypes.map((serviceType) => (
                <span
                  key={serviceType}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {SERVICE_LABELS[serviceType]}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-400">
                {EMPTY_VALUE_LABEL}
              </span>
            )}
          </div>
        </div>

        {/* Original inquiry */}
        {lead.message?.trim() && (
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Inquiry
            </label>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              {lead.message}
            </div>
          </div>
        )}

        {/* Editable fields */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* Budget */}
          <div>
            <label
              htmlFor={`budget-${lead.id}`}
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Budget
            </label>

            <div className="relative">
              <input
                id={`budget-${lead.id}`}
                type="text"
                value={draft.budget}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    budget: event.target.value,
                  }))
                }
                placeholder="e.g. $10,000"
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-20 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
              />

              {draft.budget && (
                <button
                  type="button"
                  onClick={() =>
                    setDraft((current) => ({
                      ...current,
                      budget: "",
                    }))
                  }
                  disabled={saving}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                >
                  Clear
                </button>
              )}
            </div>

            <p className="mt-1.5 text-xs text-slate-400">
              Leave empty to remove the budget.
            </p>
          </div>

          {/* Timeline */}
          <div>
            <label
              htmlFor={`timeline-${lead.id}`}
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Timeline
            </label>

            <div className="relative">
              <input
                id={`timeline-${lead.id}`}
                type="number"
                value={Number(draft.timeline.timelineValue)}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    timeline: {
                      ...current.timeline,
                      timelineValue: event.target.value,
                    },
                  }))
                }
                placeholder="e.g. 3 weeks"
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-20 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
              />

              {draft.timeline && (
                <select
                  value={draft.timeline.timelineUnit}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      timeline: {
                        ...current.timeline,
                        timelineUnit: event.target.value as TIMELINEUNIT,
                      },
                    }))
                  }
                  className="h-full absolute right-0 rounded-lg border border-slate-300 bg-white px-2 py-1"
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months</option>
                </select>
              )}
            </div>

            <p className="mt-1.5 text-xs text-slate-400">
              Add or update the expected delivery timeline.
            </p>
          </div>

          {/* Status */}
          <div>
            <label
              htmlFor={`status-${lead.id}`}
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Project status
            </label>

            <select
              id={`status-${lead.id}`}
              value={draft.status}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  status: event.target.value as STATUS,
                }))
              }
              disabled={saving}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <p className="mt-1.5 text-xs text-slate-400">
              Change where this project currently sits in the pipeline.
            </p>
          </div>
        </div>

        {/* Read-only metadata */}
        <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
          <InfoItem
            label="Lead source"
            value={lead.source || EMPTY_VALUE_LABEL}
          />

          <InfoItem
            label="Current budget"
            value={lead.budget || EMPTY_VALUE_LABEL}
          />

          <InfoItem
            label="Current timeline"
            value={
              lead.timeline?.timelineValue
                ? `${lead.timeline.timelineValue} ${lead.timeline.timelineValue === "01" ? lead.timeline.timelineUnit.slice(0, -1) : lead.timeline.timelineUnit}`
                : EMPTY_VALUE_LABEL
            }
          />

          <InfoItem label="Current status" value={lead.status} />
        </div>

        {/* Save */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            {hasChanges
              ? "You have unsaved changes."
              : "All project fields are saved."}
          </p>
          <div className="flex flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                setShowDeleteProjectModal(true);
                setSelectedLeadId(lead.id);
              }}
              disabled={showDeleteProjectModal}
              className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {showDeleteProjectModal
                ? "Deleting project..."
                : "Delete Project"}
            </button>
            <button
              type="button"
              onClick={() => void saveLead()}
              disabled={!hasChanges || saving}
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving project..." : "Save project changes"}
            </button>
          </div>
        </div>
      </div>

      {showDeleteProjectModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deletingProject) {
              setShowDeleteProjectModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-project-title"
            aria-describedby="delete-project-description"
            className="w-3/4 h-3/4 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="shrink-0 border-b border-slate-100 px-6 py-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 ring-1 ring-red-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v4m0 4h.01M10.3 3.84 2.76 17a2 2 0 0 0 1.74 3h15a2 2 0 0 0 1.74-3L13.7 3.84a2 2 0 0 0-3.4 0Z"
                    />
                  </svg>
                </div>

                <div className="min-w-0">
                  <h2
                    id="delete-project-title"
                    className="text-lg font-semibold tracking-tight text-slate-950"
                  >
                    Delete project?
                  </h2>

                  <p
                    id="delete-project-description"
                    className="mt-1 text-sm leading-5 text-slate-500"
                  >
                    This is a permanent destructive action. Review the
                    consequences before continuing.
                  </p>
                </div>
              </div>
            </div>

            {/* Scrollable content */}
            <div
              className="min-h-0 flex-1 overflow-y-auto px-6 py-5"
              onWheel={(event) => event.stopPropagation()}
            >
              {/* Warning */}
              <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-900">
                  What will happen
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-5 text-red-800">
                  <li className="flex gap-2">
                    <span className="mt-0.5 shrink-0">•</span>
                    <span>
                      The selected project/lead will be permanently removed from
                      this client.
                    </span>
                  </li>

                  <li className="flex gap-2">
                    <span className="mt-0.5 shrink-0">•</span>
                    <span>
                      Its budget, timeline, status, inquiry details, and project
                      metadata will no longer be available through this record.
                    </span>
                  </li>

                  <li className="flex gap-2">
                    <span className="mt-0.5 shrink-0">•</span>
                    <span>
                      This action cannot be undone from the admin dashboard.
                    </span>
                  </li>

                  <li className="flex gap-2">
                    <span className="mt-0.5 shrink-0">•</span>
                    <span>
                      Any external CRM or integration data will only change if
                      your backend explicitly removes or updates it.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Project summary */}
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      Project
                    </p>

                    <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                      {selectedLead?.id ?? "Selected project"}
                    </p>
                  </div>

                  {selectedLead?.status && (
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
                      {selectedLead.status}
                    </span>
                  )}
                </div>

                {selectedLead?.message && (
                  <p className="mt-3 line-clamp-3 text-sm leading-5 text-slate-600">
                    {selectedLead.message}
                  </p>
                )}
              </div>

              {/* Confirmation */}
              <div className="mt-4">
                <label
                  htmlFor="delete-confirmation"
                  className="block text-sm font-medium text-slate-800"
                >
                  Type{" "}
                  <span className="font-semibold text-red-600">DELETE</span> to
                  confirm
                </label>

                <input
                  id="delete-confirmation"
                  type="text"
                  value={deleteConfirmation}
                  onChange={(event) =>
                    setDeleteConfirmation(event.target.value)
                  }
                  disabled={deletingProject}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="DELETE"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
                />
              </div>

              {/* Password */}
              <div className="mt-4">
                <label
                  htmlFor="admin-delete-password"
                  className="block text-sm font-medium text-slate-800"
                >
                  Admin password
                </label>

                <input
                  id="admin-delete-password"
                  type="password"
                  value={adminPassword}
                  onChange={(event) => setAdminPassword(event.target.value)}
                  disabled={deletingProject}
                  autoComplete="current-password"
                  placeholder="Enter your admin password"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-50"
                />

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Your password is used only to authorize this destructive
                  action. Never log or store it in the browser.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="shrink-0 flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  if (deletingProject) return;

                  setAdminPassword("");
                  setDeleteConfirmation("");
                  setShowDeleteProjectModal(false);
                }}
                disabled={deletingProject}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={
                  deletingProject ||
                  deleteConfirmation.trim().toUpperCase() !== "DELETE" ||
                  !adminPassword.trim()
                }
                onClick={handleDeleteProject}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-200 disabled:cursor-not-allowed disabled:bg-red-300"
              >
                {deletingProject
                  ? "Deleting project..."
                  : "Delete project permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

interface InfoItemProps {
  label: string;
  value: string;
}

const InfoItem: React.FC<InfoItemProps> = ({ label, value }) => {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 wrap-break-word text-sm font-medium text-slate-800">
        {value}
      </p>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  small?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, small = false }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p
        className={`mt-2 font-semibold text-slate-950 ${
          small ? "break-all text-sm" : "text-2xl tracking-tight"
        }`}
      >
        {value}
      </p>
    </div>
  );
};

export default FetchClient;
