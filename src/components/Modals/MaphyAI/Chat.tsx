"use client";
import Image from "next/image";
import React, { useContext, useEffect, useRef, useState } from "react";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import CloseIcon from "@mui/icons-material/Close";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { Send } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import MarkdownMessage from "./MarkdownMessage";
import TypewriterMessage from "./TypewriterMessage";
import { UserContext } from "@/src/contexts/user.context";
interface QuickReply {
  id: string;
  label: string;
  prompt?: string;
  requiresLogin?: boolean;
  children?: QuickReply[];
}

const quickReplies: QuickReply[] = [
  {
    id: "account",
    label: "👤 Account",
    requiresLogin: true,
    children: [
      {
        id: "account-change",
        label: "Change account details",
        prompt: "I want to change my account details",
      },
      {
        id: "account-view",
        label: "Know my account details",
        prompt: "Show me my account details",
      },
      {
        id: "account-notify",
        label: "Notification preferences",
        prompt: "I want to change my notification preferences",
      },
      {
        id: "account-delete",
        label: "Delete my data",
        prompt: "I want to delete my data",
      },
    ],
  },
  {
    id: "orders",
    label: "📦 My Order Requests",
    requiresLogin: true,
    children: [
      {
        id: "orders-count",
        label: "Total order requests",
        prompt: "How many order requests have I made in total?",
      },
      {
        id: "orders-status",
        label: "Status of a request",
        prompt: "I want to check the status of a specific order request",
      },
      {
        id: "orders-details",
        label: "Order request details",
        prompt: "I want to see the details of a specific order request",
      },
      {
        id: "orders-revoke",
        label: "Revoke a request",
        prompt: "I want to revoke an order request",
      },
      {
        id: "orders-change",
        label: "Change a request",
        prompt: "I want to change an existing order request",
      },
      {
        id: "orders-urgent",
        label: "Mark as urgent",
        prompt: "I want to mark my order request as urgent",
      },
    ],
  },
  {
    id: "start",
    label: "🚀 Start a Project",
    children: [
      {
        id: "start-request",
        label: "Start an order request",
        prompt: "I want to start a new order request",
      },
      {
        id: "start-estimate",
        label: "Get a price estimate",
        prompt: "I want a rough price estimate for my project",
      },
      {
        id: "start-fit",
        label: "Which service fits me?",
        prompt: "Help me choose the right service for my goal",
      },
      {
        id: "start-pricing",
        label: "Pricing and packages",
        prompt: "Show me your pricing and packages",
      },
      {
        id: "start-time",
        label: "How long will it take?",
        prompt: "How long does a typical project take?",
      },
      {
        id: "start-process",
        label: "How does it work?",
        prompt: "Explain your working process step by step",
      },
    ],
  },
  {
    id: "about",
    label: "💼 About Mahesh",
    children: [
      { id: "about-me", label: "About Mahesh", prompt: "Tell me about Mahesh" },
      {
        id: "about-projects",
        label: "Projects",
        prompt: "Show me Mahesh's projects",
      },
      {
        id: "about-testimonials",
        label: "Testimonials",
        prompt: "Show me client testimonials",
      },
      {
        id: "about-stack",
        label: "Tech stack",
        prompt: "What tech stack does Mahesh use?",
      },
      {
        id: "about-faq",
        label: "FAQ",
        prompt: "Show me frequently asked questions",
      },
    ],
  },
  {
    id: "contact",
    label: "📞 Contact",
    children: [
      {
        id: "contact-details",
        label: "Contact details",
        prompt: "I need Mahesh's contact details",
      },
      {
        id: "contact-mail",
        label: "Send a mail to Mahesh",
        prompt: "I want to send a mail to Mahesh. Help me write it",
      },
      {
        id: "contact-call",
        label: "Book a call",
        prompt: "I want to book a call with Mahesh",
      },
      {
        id: "contact-human",
        label: "Talk to a human",
        prompt: "I want to talk to Mahesh directly",
      },
    ],
  },
  {
    id: "afterhire",
    label: "🛠️ After Hiring",
    requiresLogin: true,
    children: [
      {
        id: "after-progress",
        label: "Project progress",
        prompt: "What is the progress of my project?",
      },
      {
        id: "after-feedback",
        label: "Feedback / revisions",
        prompt: "I want to share feedback or request revisions",
      },
      {
        id: "after-payment",
        label: "Payment status",
        prompt: "What is my payment status?",
      },
      {
        id: "after-bug",
        label: "Report a bug",
        prompt: "I want to report a bug in my delivered project",
      },
      {
        id: "after-support",
        label: "Maintenance plans",
        prompt: "Tell me about support and maintenance plans",
      },
    ],
  },
  {
    id: "smart",
    label: "✨ Smart Help",
    children: [
      {
        id: "smart-ask",
        label: "Ask anything",
        prompt: "I have a different question",
      },
      {
        id: "smart-idea",
        label: "Describe my idea",
        prompt:
          "I want to describe my project idea so you can turn it into requirements",
      },
      {
        id: "smart-features",
        label: "Suggest features",
        prompt: "Suggest features for my project",
      },
    ],
  },
];
interface messages {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string | Date;
  status?: "sending" | "sent" | "error";
}
interface props {
  onClose: () => void;
}
const Chat: React.FC<props> = ({ onClose }) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const chatRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const user = useContext(UserContext)?.user;
  const [loading, setLoading] = useState<boolean>(false);
  const [prompt, setPrompt] = useState<string>("");
  const [showEmoticon, setShowEmoticon] = useState<boolean>(false);
  const [introTyping, setIntroTyping] = useState(true);
  const [activeReply, setActiveReply] = useState<QuickReply | null>(null);
  // Is the quick-reply menu currently shown?
  const [menuVisible, setMenuVisible] = useState<boolean>(false);
  // The submenu the last quick reply was picked from (used by the "Back" button)
  const [lastMenu, setLastMenu] = useState<QuickReply | null>(null);

  const [messages, setMessages] = useState<messages[]>([
    {
      id: "initial-message",
      role: "assistant",
      content: `Hi${(user as { name?: string } | null | undefined)?.name ? ` ${(user as { name?: string }).name?.split(" ")[0]}` : ""}! I'm MaphyAI. How can I help you today?`,
      createdAt: new Date(),
      status: "sent",
    },
  ]);

  const handleResponse = async (text: string) => {
    const trimmedPrompt = (text ?? prompt).trim();

    if (!trimmedPrompt || loading) {
      return;
    }

    // Hide the menu while a message is being sent
    setMenuVisible(false);

    const messageId = Date.now().toString();
    const assistantMessageId = `${messageId}-assistant`;

    try {
      setLoading(true);

      // Send only role + content to the backend
      const formattedMessages = messages
        .filter((message) => message.content.trim())
        .map((message) => ({
          role: message.role,
          content: message.content,
        }));

      // Add user message immediately
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: messageId,
          role: "user",
          content: trimmedPrompt,
          createdAt: new Date(),
          status: "sending",
        },
      ]);

      setPrompt("");

      const response = await fetch(`${backendUri}/api/maphyai/generate-text`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prevMessages: formattedMessages,
          prompt: trimmedPrompt,
        }),
      });

      // Backend failed before streaming started
      if (!response.ok) {
        let errorMessage = "Unable to generate a response.";

        try {
          const errorData = await response.json();

          if (errorData?.message) {
            errorMessage = errorData.message;
          }
        } catch {
          // Response wasn't JSON
        }

        setMessages((prevMessages) =>
          prevMessages.map((message) =>
            message.id === messageId
              ? {
                  ...message,
                  status: "error",
                }
              : message,
          ),
        );

        toast.info(errorMessage);
        return;
      }

      // Mark user message as sent
      setMessages((prevMessages) =>
        prevMessages.map((message) =>
          message.id === messageId
            ? {
                ...message,
                status: "sent",
              }
            : message,
        ),
      );

      if (!response.body) {
        throw new Error("Streaming response body is unavailable.");
      }

      // Create an empty assistant message immediately
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: assistantMessageId,
          role: "assistant",
          content: "",
          createdAt: new Date(),
          status: "sending",
        },
      ]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let assistantContent = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        const chunk = decoder.decode(value, {
          stream: true,
        });

        assistantContent += chunk;

        // Update assistant message with every streamed chunk
        setMessages((prevMessages) =>
          prevMessages.map((message) =>
            message.id === assistantMessageId
              ? {
                  ...message,
                  content: assistantContent,
                }
              : message,
          ),
        );
      }

      // Flush any remaining decoder content
      const remainingChunk = decoder.decode();

      if (remainingChunk) {
        assistantContent += remainingChunk;

        setMessages((prevMessages) =>
          prevMessages.map((message) =>
            message.id === assistantMessageId
              ? {
                  ...message,
                  content: assistantContent,
                }
              : message,
          ),
        );
      }

      // Mark assistant message as completed
      setMessages((prevMessages) =>
        prevMessages.map((message) =>
          message.id === assistantMessageId
            ? {
                ...message,
                status: "sent",
              }
            : message,
        ),
      );
    } catch (error) {
      console.error("Error generating response:", error);

      // User message failed
      setMessages((prevMessages) =>
        prevMessages.map((message) =>
          message.id === messageId
            ? {
                ...message,
                status: "error",
              }
            : message,
        ),
      );

      // Remove incomplete assistant message if one was created
      setMessages((prevMessages) =>
        prevMessages.filter((message) => message.id !== assistantMessageId),
      );

      toast.error("Unable to generate a response.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !loading &&
        chatRef.current &&
        !chatRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });
  useEffect(() => {
    const initialMessage = `Hi${(user as { name?: string } | null | undefined)?.name ? ` ${(user as { name?: string }).name?.split(" ")[0]}` : ""}! I'm MaphyAI. How can I help you today?`;

    let index = 0;
    let interval: ReturnType<typeof setInterval> | null = null;
    let typingTimeout: ReturnType<typeof setTimeout> | null = null;

    typingTimeout = setTimeout(() => {
      const messageId = `intro-${Date.now()}`;

      setMessages([
        {
          id: messageId,
          role: "assistant",
          content: "",
          createdAt: new Date(),
          status: "sending",
        },
      ]);

      interval = setInterval(() => {
        index += 1;

        setMessages((prevMessages) =>
          prevMessages.map((message) =>
            message.id === messageId
              ? {
                  ...message,
                  content: initialMessage.slice(0, index),
                }
              : message,
          ),
        );

        if (index >= initialMessage.length) {
          if (interval) {
            clearInterval(interval);
          }

          setMessages((prevMessages) =>
            prevMessages.map((message) =>
              message.id === messageId
                ? {
                    ...message,
                    content: initialMessage,
                    status: "sent",
                  }
                : message,
            ),
          );

          setIntroTyping(false);
          // Show the main menu once the greeting has finished typing
          setMenuVisible(true);
        }
      }, 22);
    }, 500);

    return () => {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }

      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  // Keep the newest message / buttons in view
  // Scroll only inside the message list, never the page behind it
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.stopPropagation();

      const atTop = el.scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && e.deltaY > 0;
      if (atTop || atBottom) e.preventDefault();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const showQuickReplies = !introTyping && !loading && menuVisible;

  const visibleReplies = activeReply?.children ?? quickReplies;

  // "Back" and "Main menu" buttons shown after the AI has replied
  const lastMessage = messages[messages.length - 1];
  const showPostReplyActions =
    !introTyping &&
    !loading &&
    !menuVisible &&
    messages.some((m) => m.role === "user") &&
    !!lastMessage &&
    ((lastMessage.role === "assistant" &&
      lastMessage.status === "sent" &&
      lastMessage.content.trim() !== "") ||
      lastMessage.status === "error");

  const openMenu = (menu: QuickReply | null) => {
    setActiveReply(menu);
    setMenuVisible(true);
  };

  const handleQuickReply = (reply: QuickReply) => {
    if (reply.requiresLogin && !user) {
      toast.info("Please log in to use this option.");
      return;
    }
    if (reply.children) {
      setActiveReply(reply);
      return;
    }
    // Remember which submenu this came from so "Back" can return to it
    setLastMenu(activeReply);
    setActiveReply(null);
    handleResponse(reply.prompt ?? reply.label);
  };
  return (
    <div className="absolute bottom-16 right-0">
      <div className="h-5 lg:h-10 w-full flex justify-end">
        <button className="absolute cursor-pointer" onClick={() => onClose()}>
          <CloseIcon fontSize="large" />
        </button>
      </div>
      <div
        // ref={chatRef}
        onContextMenu={(e) => e.preventDefault()}
        className="flex h-100 w-70 lg:h-125 lg:w-100 flex-col gap-2 lg:gap-3 rounded-3xl border border-slate-200 bg-white p-2 lg:p-4 shadow-2xl"
      >
        <div className="w-full flex flex-col justify-center items-center gap-2 lg:gap-3">
          <h3 className="font-extrabold text-lg lg:text-2xl flex justify-center items-center">
            Maphy
            <Image
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              src="/logo.svg"
              width={40}
              height={40}
              className="w-4 h-4 lg:w-5 lg:h-5 object-contain"
              alt="Logo of Website"
            />
          </h3>
          <p className="text-gray-600 font-normal text-sm">
            Ready to start a project? Chat with MaphyAI to get expert guidance
            and take the next step.
          </p>
        </div>
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="min-h-0 w-full flex-1 overflow-y-auto px-1 py-2 overscroll-contain"
        >
          <div className="flex flex-col gap-3">
            {introTyping && messages.length === 0 && (
              <div className="flex w-full justify-start">
                <div className="rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                  </div>
                </div>
              </div>
            )}
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex w-full ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 lg:px-4 lg:py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-slate-900 text-white"
                      : "rounded-bl-sm bg-slate-200 text-slate-800"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <TypewriterMessage
                      content={message.content}
                      isStreaming={message.status === "sending"}
                    />
                  ) : (
                    <p className="whitespace-pre-wrap wrap-break-word">
                      {message.content}
                    </p>
                  )}

                  {message.status === "sending" && (
                    <p className="mt-1 text-[11px] opacity-60">Sending...</p>
                  )}

                  {message.status === "error" && (
                    <p className="mt-1 text-[11px] text-red-500">
                      Failed to send
                    </p>
                  )}
                </div>
              </div>
            ))}
            {showQuickReplies && (
              <div className="flex flex-col gap-2 pt-1">
                {activeReply && (
                  <button
                    type="button"
                    onClick={() => setActiveReply(null)}
                    className="w-fit text-sm text-slate-500 hover:text-slate-900"
                  >
                    ← Back
                  </button>
                )}
                <div className="flex flex-wrap gap-2">
                  {visibleReplies.map((reply) => (
                    <button
                      key={reply.id}
                      type="button"
                      onClick={() => handleQuickReply(reply)}
                      className="rounded-full border border-slate-300 bg-white px-2 py-1 lg:px-3 lg:py-1.5 text-sm text-slate-800 transition hover:bg-slate-900 hover:text-white"
                    >
                      {reply.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {showPostReplyActions && (
              <div className="flex flex-wrap gap-1 lg:gap-2 pt-1">
                {lastMenu && (
                  <button
                    type="button"
                    onClick={() => openMenu(lastMenu)}
                    className="rounded-full border border-slate-300 bg-white px-2 py-1 lg:px-3 lg:py-1.5 text-sm text-slate-800 transition hover:bg-slate-900 hover:text-white"
                  >
                    ← Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openMenu(null)}
                  className="rounded-full border border-slate-300 bg-white px-2 py-1 lg:px-3 lg:py-1.5 text-sm text-slate-800 transition hover:bg-slate-900 hover:text-white"
                >
                  🏠 Main menu
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white text-black border border-gray-400 rounded-2xl w-full flex flex-row justify-between items-center gap-2 lg:gap-3 px-2 py-2 lg:px-3 lg:py-3">
          <div className="flex gap-1 lg:gap-2">
            <button className="relative" onClick={() => setShowEmoticon(true)}>
              <InsertEmoticonIcon />
              {showEmoticon && (
                <div className="absolute bottom-14 left-0 w-70 lg:w-87.5 z-50">
                  <EmojiPicker
                    width="100%"
                    height={350}
                    onEmojiClick={(emojiData: EmojiClickData) => {
                      setPrompt((prev) => prev + emojiData.emoji);
                      setShowEmoticon(false);
                    }}
                  />
                </div>
              )}
            </button>
            <button>
              <AttachFileIcon />
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Typed messages have no submenu to go "Back" to
              setLastMenu(null);
              handleResponse(prompt);
            }}
            className="w-full flex justify-between items-center"
          >
            <input
              className="w-[90%] outline-none shadow-none"
              type="text"
              placeholder="Enter message..."
              disabled={loading}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button disabled={loading} type="submit" className="">
              <Send />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
