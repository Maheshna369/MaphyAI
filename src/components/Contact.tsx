"use client";
import React, { useContext, useEffect, useRef, useState } from "react";
import { toast, Toaster } from "sonner";
import { z } from "zod";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import axios from "axios";
import { UserContext } from "../contexts/user.context";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { UserRequestsContext } from "../contexts/request.context";
import { useSearchParams } from "next/navigation";
export const ServiceType = {
  BUSINESS_WEBSITE: { name: "Business Website", id: "business_website" },
  AI_CHATBOT: { name: "AI Chatbot Integration", id: "ai_chatbot_integration" },
  WEB_APP: { name: "Custom Web Application", id: "custom_web_application" },
  REDESIGN: { name: "Website Redesign", id: "website_redesign" },
  ECOMMERCE: { name: "E-Commerce Website", id: "ecommerce_website" },
  NOT_SURE: { name: "Not Sure", id: "not_sure" },
} as const;

export type ServiceType = (typeof ServiceType)[keyof typeof ServiceType];
type FormData = {
  name: string;
  email: string;
  phoneNumber: string;
  message: string;
  services: string[];
};
const Contact = () => {
  //refs
  const leadMORef = useRef<HTMLUListElement>(null);
  const leadORef = useRef<HTMLDivElement>(null);
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const searchParams = useSearchParams();
  const userContext = useContext(UserContext);
  const user = userContext?.user;
  const setUser = userContext?.setUser;
  const formSchema = z.object({
    name: z.string().min(2, "Enter your name"),
    email: z.string().email("Enter a valid email"),
    phoneNumber: z.string().optional(),
    message: z.string().min(10, "Describe your project (min 10 chars)"),
    services: z
      .array(
        z.object({
          id: z.string(),
        }),
      )
      .min(1, "Select at least one service"),
  });
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [form, setForm] = useState<FormData | null>({
    name: "",
    email: "",
    phoneNumber: "",
    message: "",
    services: [],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const userRequestsContext = useContext(UserRequestsContext);
  const requests = userRequestsContext?.requests;
  const setRequests = userRequestsContext?.setRequests;
  const [showLeadMO, setShowLeadMO] = useState<boolean>(false);
  const [showLeadO2, setShowLeadO2] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string>("");
  const [RSCmsg, setRSCmsg] = useState<string>("");
  const [reqSubmitting, setReqSubmitting] = useState<boolean>(false);
  const validateField = (field: string, value: any) => {
    const result =
      formSchema.shape[field as keyof typeof formSchema.shape].safeParse(value);

    setErrors((prev) => ({
      ...prev,
      [field]: result.success ? "" : result.error.issues[0].message,
    }));
  };
  interface RequestStatusMap {
    pending: string;
    "in-progress": string;
    resolved: string;
    rejected: string;
    cancelled: string;
  }

  const formatRequestStatus = (status: unknown): string => {
    const statusMap: RequestStatusMap = {
      pending: "Pending",
      "in-progress": "In Progress",
      resolved: "Resolved",
      rejected: "Rejected",
      cancelled: "Cancelled",
    };

    return typeof status === "string" && status in statusMap
      ? statusMap[status as keyof typeof statusMap]
      : "Unknown Status";
  };
  const handleLDelReq = async () => {
    try {
      if (!selectedId) return;
      setReqSubmitting(true);
      const response = await axios.post(
        `${backendUri}/api/request/create`,
        {
          leadId: selectedId,
          requestType: "lead-deletion",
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
          setShowLeadMO(false);
          setSelectedId("");
        } else {
          toast.info(data.message);
          setShowLeadMO(false);
          setSelectedId("");
        }
      }
    } catch (error) {
      console.error("Error while requesting for deletion of lead: ", error);
      toast.error("An error occurred while submitting the form.");
    } finally {
      setReqSubmitting(false);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    try {
      e.preventDefault();

      if (!form) return;
      setSubmitting(true);
      if (
        form.name.trim() === "" ||
        form.email.trim() === "" ||
        form.message.trim() === "" ||
        form.services.length === 0
      ) {
        setSubmitting(false);
        return toast.info("Please fill all required fields");
      }
      const response = await axios.post(
        `${backendUri}/api/contact`,
        {
          name: form.name,
          email: form.email,
          phoneNumber: form.phoneNumber,
          message: form.message,
          serviceTypes: form.services,
        },
        { withCredentials: true },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success) {
          console.log(
            `The value of 1 is ${data.isUserSessionNew}, 2 is ${data.user} and 3 is ${data.leads}`,
          );
          if (data.isUserSessionNew) {
            const user = data.user;
            const leads = data.leads;
            setUser?.({
              name: user.name,
              email: user.email,
              userId: user.userId,
              phoneNumber: {
                country: user.phoneNumber.country,
                countryCode: user.phoneNumber.countryCode,
                number: user.phoneNumber.number,
                fullNumber: user.phoneNumber.fullNumber,
              },
              leads: leads.map((lead: any) => ({
                id: lead.id,
                message: lead.message,
                serviceTypes: lead.serviceTypes,
                budget: lead.budget,
                timeline: lead.timeline,
                source: lead.source,
                status: lead.status,
                createdAt: lead.createdAt || null,
                updatedAt: lead.updatedAt || null,
              })),
              createdAt: user.createdAt || null,
              updatedAt: user.updatedAt || null,
            });
          } else {
            setUser?.((user) => {
              if (!user) return null;
              return {
                ...user,
                leads: data.savedLead,
              };
            });
          }

          console.log("Lead submitted successfully !");
          toast.success(data.message);
          setForm({
            name: "",
            email: "",
            phoneNumber: "",
            message: "",
            services: [],
          });
        } else {
          toast.info(data.message);
        }
      }
    } catch (error) {
      console.error(`Error while submitting the contact form: ${error}`);
      toast.error("An error occurred while submitting the form.");
    } finally {
      setSubmitting(false);
    }
  };
  useEffect(() => {
    if (user?.userId) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber.fullNumber || "",
        message: "",
        services: [],
      });
    }
  }, [user]);
  useEffect(() => {
    const message = searchParams.get("formMessage");
    const service = searchParams.get("formService");
    if (message) {
      setForm((prev: any) => {
        return { ...prev, message: message };
      });
    }
    if (service === "Not Sure") {
      setForm((prev: any) => {
        return { ...prev, services: ["not_sure"] };
      });
      toast.info(
        `You need to fill the form to submit your request for ${service} service.`,
      );
    }
    if (service === "Business Website with AI") {
      setForm((prev: any) => {
        return {
          ...prev,
          services: ["business_website", "ai_chatbot_integration"],
        };
      });
      toast.info(
        `You need to fill the form to submit your request for ${service} service.`,
      );
    }
  }, [searchParams]);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        leadMORef.current &&
        !leadMORef.current.contains(event.target as Node) &&
        !reqSubmitting
      ) {
        setShowLeadMO(false);
        setShowLeadO2(false);
        setSelectedId("");
        setRSCmsg("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        leadORef.current &&
        !leadORef.current.contains(event.target as Node) &&
        !reqSubmitting
      ) {
        setShowLeadMO(false);
        setShowLeadO2(false);
        setSelectedId("");
        setRSCmsg("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <section
      id="contact"
      className="w-screen h-auto lg:h-screen flex flex-col justify-center items-center gap-5 lg:gap-10 bg-white px-8 py-3 lg:px-16 lg:py-5"
    >
      <div className="flex flex-col justify-center items-center gap-3 lg:gap-5">
        <h3 className="text-black text-start lg:text-center font-bold text-xl lg:text-3xl">
          {user?.userId
            ? "Want to discuss another project"
            : "Let’s Build Your Project"}
        </h3>
        <p className="text-black text-start lg:text-center font-normal">
          Share your requirements and get a clean, scalable solution built with
          performance and automation in mind.
        </p>
      </div>
      <div className="w-full flex flex-col lg:flex-row justify-center items-center lg:justify-between lg:items-center gap-3 lg:gap-0 text-left ">
        <form
          className="lg:w-[30%]  flex flex-col justify-center items-center gap-2 lg:gap-4"
          onSubmit={handleSubmit}
        >
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-2">
            <label className="w-full text-black font-normal" htmlFor="name">
              Name <span className="text-red-700">*</span>
            </label>
            <input
              className={`w-full border border-gray-300 rounded-lg px-3 py-2 ${user?.userId ? "bg-gray-100" : ""}`}
              type="text"
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              onChange={(e) =>
                setForm((prev: any) => {
                  return { ...prev, name: e.target.value };
                })
              }
              value={form?.name}
              disabled={user?.userId ? true : submitting}
              placeholder="Enter your name"
            />{" "}
            {touched.name && errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-2">
            <label className="w-full text-black font-normal" htmlFor="email">
              Email
            </label>
            <input
              className={`w-full border border-gray-300 rounded-lg px-3 py-2 ${user?.userId ? "bg-gray-100" : ""}`}
              type="email"
              onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              onChange={(e) =>
                setForm((prev: any) => {
                  return { ...prev, email: e.target.value };
                })
              }
              value={form?.email}
              disabled={user?.userId ? true : submitting}
              placeholder="you@company.com"
            />
            {touched.email && errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-2">
            <label
              className="w-full text-black font-normal"
              htmlFor="phoneNumber"
            >
              Phone Number
            </label>
            <PhoneInput
              className={`w-full border border-gray-300 rounded-lg px-3 py-2 ${user?.userId ? "bg-gray-100" : ""}`}
              international
              defaultCountry="US"
              onBlur={() =>
                setTouched((prev) => ({ ...prev, phoneNumber: true }))
              }
              countryCallingCodeEditable={false}
              onChange={(value) =>
                setForm((prev: any) => ({
                  ...prev,
                  phoneNumber: value || "",
                }))
              }
              value={form?.phoneNumber}
              disabled={user?.userId ? true : submitting}
              placeholder="+1(555) 000-0000"
            />
            {touched.phoneNumber && errors.phoneNumber && (
              <p className="text-red-500 text-sm">{errors.phoneNumber}</p>
            )}
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-2">
            <label className="w-full text-black font-normal" htmlFor="message">
              Message
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              name="message"
              id="messageid"
              onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
              onChange={(e) =>
                setForm((prev: any) => {
                  return { ...prev, message: e.target.value };
                })
              }
              value={form?.message}
              disabled={submitting}
              placeholder="Leave us a message..."
            ></textarea>
            {touched.name && errors.name && (
              <p className="text-red-500 text-sm">{errors.message}</p>
            )}
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-2">
            <label htmlFor="services">Services</label>
            <div className="flex flex-row flex-wrap lg:grid lg:grid-cols-2 gap-1 lg:gap-3">
              {Object.values(ServiceType).map((service) => (
                <div key={service.id}>
                  <input
                    type="checkbox"
                    id={service.id}
                    checked={form?.services.includes(service.id) || false}
                    onChange={(e) =>
                      setForm((prev: any) => ({
                        ...prev,
                        services: e.target.checked
                          ? [...prev.services, service.id]
                          : prev.services.filter((s: any) => s !== service.id),
                      }))
                    }
                    disabled={submitting}
                  />
                  <label htmlFor={service.name} className="ml-2">
                    {service.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-1">
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex justify-center items-center px-3 py-2 lg:px-5 lg:py-3 bg-black text-white border border-gray-100 rounded-xl"
            >
              {submitting
                ? "Sending..."
                : user?.userId
                  ? "Send Enquiry Again"
                  : "Send Message"}
            </button>
          </div>
        </form>
        {user?.userId && (
          <div className="w-full lg:w-[30%] lg:flex lg:flex-col lg:justify-center items-center gap-3 min-h-0">
            <h4 className="text-black text-start lg:text-center font-bold text-xl">
              Your Requests
            </h4>
            <p className=" text-gray-500 text-start lg:text-center font-normal">
              You can view your previous requests and their status here.
            </p>
            <ul
              className="
     w-full
    max-h-100
    min-h-0
    space-y-3
    overflow-y-auto
    overscroll-contain
    scroll-smooth
   
  "
            >
              {user?.leads?.length > 0 ? (
                user.leads.map((lead) => {
                  const serviceLabels: Record<string, string> = {
                    business_website: "Business Website",
                    ai_chatbot_integration: "AI Chatbot",
                    custom_web_application: "Custom Web App",
                    website_redesign: "Website Redesign",
                    ecommerce_website: "E-commerce Website",
                    not_sure: "Not Sure",
                  };

                  const statusStyles: Record<string, string> = {
                    new: "bg-blue-50 text-blue-700 ring-blue-600/10",
                    contacted:
                      "bg-violet-50 text-violet-700 ring-violet-600/10",
                    qualified: "bg-amber-50 text-amber-700 ring-amber-600/10",
                    proposal_sent:
                      "bg-orange-50 text-orange-700 ring-orange-600/10",
                    won: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
                    lost: "bg-red-50 text-red-700 ring-red-600/10",
                  };

                  const statusLabels: Record<string, string> = {
                    "new-inquiry": "New Inquiry",
                    contacted: "Contacted",
                    discovery: "Discovery",
                    proposal_sent: "Proposal Sent",
                    negotiation: "Negotiation",
                    "awaiting-decision": "Awaiting Decision",
                    won: "Won",
                    lost: "Lost",
                  };

                  const serviceLabel =
                    serviceLabels[lead.serviceTypes] ?? "Custom Project";

                  const statusKey = `${lead.status}`.toLowerCase();

                  const formattedDate = new Intl.DateTimeFormat("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(lead.createdAt));

                  return (
                    <li
                      key={lead.id}
                      className={`group rounded-2xl border border-gray-200 bg-white p-3 lg:p-5 shadow-sm transition-all duration-200 ${showLeadMO ? "" : "hover:-translate-y-0.5"} hover:border-gray-300 hover:shadow-md`}
                    >
                      <div className="flex flex-col gap-3 lg:gap-5 sm:flex-row sm:items-center sm:justify-between">
                        {/* Lead information */}
                        <div className=" min-w-0 flex-1">
                          <div className="relative w-full flex justify-between items-center">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                                  statusStyles[statusKey] ??
                                  "bg-gray-50 text-gray-700 ring-gray-600/10"
                                }`}
                              >
                                {statusLabels[statusKey] ?? lead.status}
                              </span>

                              <span className="text-xs text-gray-400">
                                {formattedDate}
                              </span>
                            </div>
                            <button
                              className="relative"
                              onClick={() => {
                                setSelectedId(lead.id);
                                setShowLeadMO(!showLeadMO);
                              }}
                            >
                              <MoreVertIcon />
                            </button>
                            {showLeadMO &&
                              (showLeadO2 ? (
                                <div
                                  ref={leadORef}
                                  className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
                                >
                                  <form
                                    onSubmit={(e) => {
                                      e.preventDefault();
                                      // handle submit
                                    }}
                                    className="space-y-3"
                                  >
                                    <label
                                      htmlFor="request-for-specific-changes"
                                      className="block text-sm font-medium text-slate-700"
                                    >
                                      Request for specific changes
                                    </label>

                                    <textarea
                                      name="reqforspecificchanges"
                                      id="request-for-specific-changes"
                                      value={RSCmsg}
                                      onChange={(e) =>
                                        setRSCmsg(e.currentTarget.value)
                                      }
                                      placeholder="Enter your request..."
                                      rows={4}
                                      className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                                    />

                                    <button
                                      type="submit"
                                      disabled={!RSCmsg.trim()}
                                      className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                      Submit Request
                                    </button>
                                  </form>
                                </div>
                              ) : (
                                <ul
                                  ref={leadMORef}
                                  className="absolute right-0 top-full z-50 mt-2 w-72  rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5"
                                >
                                  {[
                                    {
                                      id: 1,
                                      label: (() => {
                                        const existingRequest =
                                          requests?.requests?.find(
                                            (request) =>
                                              request.leadId === lead.id &&
                                              request.requestType ===
                                                "lead-deletion",
                                          );

                                        if (reqSubmitting)
                                          return "Requesting...";

                                        if (existingRequest) {
                                          return `Request to Withdraw (${formatRequestStatus(existingRequest.status)})`;
                                        }

                                        return "Request to Withdraw";
                                      })(),
                                    },
                                    {
                                      id: 2,
                                      label: (() => {
                                        const existingRequest =
                                          requests?.requests?.find(
                                            (request) =>
                                              request.leadId === lead.id &&
                                              request.requestType ===
                                                "lead-modification",
                                          );

                                        if (existingRequest) {
                                          return `Request for Any specific change (${formatRequestStatus(existingRequest.status)})`;
                                        }

                                        return "Request for Any specific change";
                                      })(),
                                    },
                                  ].map((opt) => (
                                    <li key={opt.id}>
                                      <button
                                        type="button"
                                        disabled={
                                          reqSubmitting ||
                                          (requests?.userId === user.userId &&
                                            requests?.requests?.some(
                                              (request) =>
                                                request.leadId === lead.id &&
                                                ((opt.id === 1 &&
                                                  request.requestType ===
                                                    "lead-deletion") ||
                                                  (opt.id === 2 &&
                                                    request.requestType ===
                                                      "lead-modification")),
                                            ))
                                        }
                                        onClick={() => {
                                          console.log("clicked", opt.id);
                                          if (opt.id === 1) {
                                            handleLDelReq();
                                          } else {
                                            setShowLeadO2(true);
                                          }
                                        }}
                                        className="w-full cursor-pointer rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-200 active:bg-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-60 disabled:hover:bg-slate-100"
                                      >
                                        {opt.label}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              ))}
                          </div>
                          <h3 className="truncate text-base font-semibold text-gray-900">
                            {serviceLabel}
                          </h3>

                          <p className="mt-1 line-clamp-2 max-w-2xl text-sm leading-6 text-gray-500">
                            {lead.message}
                          </p>

                          {/* Lead metadata */}
                          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-400">Budget</span>
                              <span className="font-semibold text-gray-900">
                                {lead.budget}
                              </span>
                            </div>

                            <div className="hidden h-4 w-px bg-gray-200 sm:block" />

                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-400">Timeline</span>
                              <span className="font-medium text-gray-700">
                                {lead.timeline?.timelineValue === null
                                  ? "Not Given"
                                  : lead.timeline.timelineValue === "01"
                                    ? `${lead.timeline.timelineValue} ${lead.timeline.timelineUnit.slice(0, -1)}`
                                    : `${lead.timeline.timelineValue} ${lead.timeline.timelineUnit}`}
                              </span>
                            </div>

                            <div className="hidden h-4 w-px bg-gray-200 sm:block" />

                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-400">Source</span>
                              <span className="font-medium capitalize text-gray-700">
                                {lead.source.replace(/_/g, " ")}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* CTA */}
                        {/* <div className="shrink-0">
                          <Link
                            href={`/dashboard/leads/${lead.id}`}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 sm:w-auto"
                          >
                            View Lead
                            <svg
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M7.21 14.77a.75.75 0 0 1 .02-1.06L10.94 10 7.23 6.29a.75.75 0 1 1 1.06-1.06l4.24 4.24a.75.75 0 0 1 0 1.06l-4.24 4.24a.75.75 0 0 1-1.06-.02Z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </Link>
                        </div> */}
                      </div>
                    </li>
                  );
                })
              ) : (
                <li className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center">
                  <div className="mx-auto max-w-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-gray-200">
                      <svg
                        className="h-6 w-6 text-gray-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M20 13V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6m16 0-3.5 3.5a2 2 0 0 1-1.414.586H8.914A2 2 0 0 1 7.5 16.5L4 13m16 0H4"
                        />
                      </svg>
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-gray-900">
                      No leads yet
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      New project inquiries will appear here automatically when
                      clients submit your contact form.
                    </p>
                  </div>
                </li>
              )}
            </ul>
          </div>
        )}
        <div className="w-full lg:w-[30%] flex flex-col justify-center items-center gap-5 lg:gap-10">
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-2">
            <h4 className="text-black text-start lg:text-center font-bold text-xl">
              Hire me
            </h4>
            <p className=" text-gray-500 text-start lg:text-center font-normal">
              Hire me from top-freelancing platforms
            </p>
            <ul className="w-full flex flex-row flex-wrap lg:flex lg:flex-row justify-between items-center text-left gap-1 lg:gap-2">
              <li
                title={"Fiverr"}
                className="group hover:scale-140 transition duration-300"
              >
                <Link href={"https://www.fiverr.com/s/99pP11E"} target="_blank">
                  <Image
                    src={"/contact/platforms/fiverr.svg"}
                    width={"50"}
                    height={"50"}
                    alt="Logo of Fiverr"
                  />
                </Link>
              </li>
              <li
                title={"Upwork"}
                className="group hover:scale-140 transition duration-300"
              >
                <Link
                  href={
                    "https://www.upwork.com/freelancers/~019c4e8bbe1881f9cd"
                  }
                  target="_blank"
                >
                  <Image
                    src={"/contact/platforms/upwork.svg"}
                    width={"50"}
                    height={"50"}
                    alt="Logo of Upwork"
                  />
                </Link>
              </li>
              <li
                title={"Freelancer"}
                className="group hover:scale-140 transition duration-300"
              >
                <Link
                  href={"https://www.freelancer.in/u/maheshnayak9639"}
                  target="_blank"
                >
                  <Image
                    src={"/contact/platforms/freelancer.svg"}
                    width={"50"}
                    height={"50"}
                    alt="Logo of Freelancer"
                  />
                </Link>
              </li>
              <li
                title="Toptal"
                className="group hover:scale-140 transition duration-300"
              >
                <Link href={"#"} target="_blank">
                  <Image
                    src={"/contact/platforms/toptal.svg"}
                    width={"50"}
                    height={"50"}
                    alt="Logo of Toptal"
                  />
                </Link>
              </li>
            </ul>
          </div>
          <div className="w-full flex flex-col lg:justify-center lg:items-start gap-1 lg:gap-2">
            <div>
              <h4 className="text-black font-bold text-xl">
                React me Directly
              </h4>
              <p className=" text-gray-500 font-normal">
                Reach me directly through platforms
              </p>
            </div>
            <ul className="flex flex-row flex-wrap lg:flex-col justify-between items-center lg:justify-center lg:items-start gap-2 lg:gap-3">
              <li className="flex justify-start lg:justify-center items-center gap-1 lg:gap-2 hover:text-blue-600 hover:scale-120 transition duration-300 hover:backdrop-blur-sm">
                <FaWhatsapp size={"25"} className="h-full" />
                <Link
                  //                 className="relative pb-1 transition-colors duration-200
                  // hover:text-blue-600 dark:hover:text-blue-400
                  // after:absolute after:left-0 after:bottom-0
                  // after:h-0.75 after:w-0
                  // after:bg-blue-600 dark:after:bg-blue-400
                  // after:transition-all after:duration-300
                  // hover:after:w-full"
                  href={"https://wa.link/1o6q1l"}
                  target="_blank"
                >
                  Start a live chat
                </Link>
              </li>
              <li className="flex justify-start lg:justify-center items-center gap-1 lg:gap-2 hover:text-blue-600 hover:scale-120 transition duration-300 hover:backdrop-blur-sm">
                <Send size={"25"} className="h-full" />
                <Link
                  //                 className="relative pb-1 transition-colors duration-200
                  // hover:text-blue-600 dark:hover:text-blue-400
                  // after:absolute after:left-0 after:bottom-0
                  // after:h-0.75 after:w-0
                  // after:bg-blue-600 dark:after:bg-blue-400
                  // after:transition-all after:duration-300
                  // hover:after:w-full"
                  href={"mailto:maheshnayak.dev@gmail.com"}
                  target="_blank"
                >
                  Shoot us an email
                </Link>
              </li>
              <li className="flex justify-start lg:justify-center items-center gap-1 lg:gap-2 hover:text-blue-600 hover:scale-120 transition duration-300 hover:backdrop-blur-sm">
                <FaLinkedin size={"25"} className="h-full" />
                <Link
                  //                 className="relative pb-1 transition-colors duration-200
                  // hover:text-blue-600 dark:hover:text-blue-400
                  // after:absolute after:left-0 after:bottom-0
                  // after:h-0.75 after:w-0
                  // after:bg-blue-600 dark:after:bg-blue-400
                  // after:transition-all after:duration-300
                  // hover:after:w-full"
                  href={"https://www.linkedin.com/in/mahesh-nayak-53b653249/"}
                  target="_blank"
                >
                  Reach me via LinkedIn
                </Link>
              </li>
              <li className="flex justify-start lg:justify-center items-center gap-1 lg:gap-2  hover:text-blue-600 hover:scale-120 transition duration-300 hover:backdrop-blur-sm">
                <FaXTwitter size={"25"} className="h-full" />
                <Link
                  //                 className="relative pb-1 transition-colors duration-200
                  // hover:text-blue-600 dark:hover:text-blue-400
                  // after:absolute after:left-0 after:bottom-0
                  // after:h-0.75 after:w-0
                  // after:bg-blue-600 dark:after:bg-blue-400
                  // after:transition-all after:duration-300
                  // hover:after:w-full"
                  href={"https://x.com/maheshnayak_dev"}
                  target="_blank"
                >
                  Reach me via X
                </Link>
              </li>
            </ul>
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-1 lg:gap-3 ">
            <div>
              <h4 className="text-black font-bold text-xl">Call me</h4>
              <p className=" text-gray-500 font-normal">
                Call me directly to discuss your project and get started soon !
              </p>
            </div>
            <div className="flex justify-center items-center gap-1 hover:scale-120 transition duration-500">
              <CallOutlinedIcon />
              <Link
                className="hover:underline hover:text-blue-700"
                href={"tel:+918658533493"}
              >
                +91 8658533493
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-center items-start gap-3"></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
