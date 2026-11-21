"use client";
import { UserContext } from "@/src/contexts/user.context";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, {
  Dispatch,
  FC,
  SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";

interface props {
  showSUModal: boolean;
  setShowSUModal: Dispatch<SetStateAction<boolean>>;
}
const SignIn: FC<props> = ({ showSUModal, setShowSUModal }) => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const router = useRouter();
  const suRef = useRef<HTMLDivElement>(null);
  const userContext = useContext(UserContext);
  const user = userContext?.user;
  const setUser = userContext?.setUser;
  const [loading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUri}/api/sign-in`,
        { email: email },
        {
          withCredentials: true,
        },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success && setUser) {
          const userData = data.user;
          const leads = data.leads;
          const formattedLeads = leads.map((lead: any) => ({
            id: lead.id,
            message: lead.message,
            serviceTypes: lead.serviceTypes,
            budget: lead.budget,
            timeline: lead.timeline,
            source: lead.source,
            status: lead.status,
            createdAt: lead.createdAt || null,
            updatedAt: lead.updatedAt || null,
          }));
          setUser({
            name: userData.name,
            email: userData.email,
            userId: userData.userId,
            phoneNumber: {
              country: userData.phoneNumber.country,
              countryCode: userData.phoneNumber.countryCode,
              number: userData.phoneNumber.number,
              fullNumber: userData.phoneNumber.fullNumber,
            },
            leads: formattedLeads,
            createdAt: userData.createdAt || null,
            updatedAt: userData.updatedAt || null,
          });
          setEmail("");
          setShowSUModal(false);
          toast.success(data.message);
        } else {
          setEmail("");
          toast.info(data.message);
        }
      }
    } catch (error) {
      console.error("Error during sign up: ", error);
      toast.error("Error while signing...Please try again later !");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !loading &&
        suRef.current &&
        !suRef.current.contains(event.target as Node)
      ) {
        setShowSUModal(false);
      }
    };
    // Add event listener when modal is open
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="w-screen h-screen z-100 fixed inset-0 flex justify-center items-center bg-black/70">
      <div
        ref={suRef}
        className="w-70 lg:w-80 h-auto bg-white text-black flex flex-col justify-center items-center gap-2 lg:gap-3 px-3 py-2 lg:px-5 lg:py-3 rounded-2xl"
      >
        <div className="w-full flex flex-col items-center justify-center gap-1 lg:gap-2">
          <h3 className="text-black font-bold text-lg lg:text-2xl">Sign In</h3>
          <p className="text-base font-normal text-gray-600">
            Access your orders, payments, and account details.
          </p>
        </div>
        <form
          className="w-full flex flex-col justify-center items-center gap-2 lg:gap-3"
          onSubmit={handleSignUp}
        >
          <div className="w-full flex flex-col items-start justify-center gap-1">
            {" "}
            <label
              className="text-base font-medium"
              id="email"
              htmlFor="email"
              title="Enter your email address"
            >
              Email
            </label>
            <input
              className="w-full px-3 py-2 
             border-0 border-b border-gray-400
             rounded-none
             focus:outline-none focus:border-blue-500"
              id="email"
              type="email"
              disabled={loading}
              placeholder="enteryour@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white px-2 py-1 lg:px-3 lg:py-2 rounded-xl"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <span className="w-full flex justify-start items-center gap-1 text-sm">
          {user ? `Welcome back, ${user.name}!` : "Have a project in mind?"}
          <button
            disabled={loading}
            onClick={() => {
              setEmail("");
              setShowSUModal(false);
              router.push("/#contact");
            }}
            className="text-blue-500 hover:underline font-medium"
          >
            {user ? "Let's Work Together" : "Let’s talk"}
          </button>
        </span>
        <span className="w-full flex justify-start items-center gap-1 text-sm">
          Are you admin?
          <Link
            href={"/admin/login"}
            className="text-blue-500 hover:underline font-medium"
          >
            &nbsp;Admin Login
          </Link>
        </span>
      </div>
    </div>
  );
};

export default SignIn;
