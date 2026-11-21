import React, { SetStateAction, useEffect, useRef, useState } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { UserProps } from "@/src/contexts/user.context";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";
import Link from "next/link";
import Profile from "./Profile";

interface props {
  showAccModal: boolean;
  setShowAccModal: React.Dispatch<SetStateAction<boolean>>;
  user: UserProps | null;
  setUser: React.Dispatch<SetStateAction<UserProps | null>>;
  loading: boolean;
  setLoading: React.Dispatch<SetStateAction<boolean>>;
}
const Account: React.FC<props> = ({
  showAccModal,
  setShowAccModal,
  user,
  setUser,
  loading,
  setLoading,
}) => {
  const accRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [logoutLoading, setLogoutLoading] = useState<boolean>(false);
  const [showProfileInfo, setShowProfileInfo] = useState<boolean>(false);
  const handleLogout = async () => {
    try {
      setLogoutLoading(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URI}/api/logout`,
        { withCredentials: true },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success && setUser) {
          // setUser({
          //   name: "",
          //   email: "",
          //   userId: "",
          //   phoneNumber: {
          //     country: "",
          //     countryCode: "",
          //     number: "",
          //     fullNumber: "",
          //   },
          //   leads: [],
          // });
          setUser(null);
          setShowAccModal(false);
          toast.success(data.message);
        } else {
          toast.info(data.message);
        }
      }
    } catch (error) {
      console.error("Error during logout: ", error);
      toast.error("An error occurred during logout. Please try again.");
    } finally {
      setLogoutLoading(false);
    }
  };
  useEffect(() => {
    if (!showAccModal || showProfileInfo) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (logoutLoading) {
        return;
      }

      if (accRef.current && !accRef.current.contains(event.target as Node)) {
        setShowAccModal(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showAccModal, showProfileInfo, logoutLoading, setShowAccModal]);
  return (
    <>
      <div className="w-screen h-screen fixed inset-0 z-100 bg-black/70 flex justify-center items-center">
        <div
          ref={accRef}
          className="w-70 h-50 lg:w-80 lg:h-60  flex flex-col justify-center items-center gap-2 lg:gap-3 bg-gray-300 text-black px-3 py-1 lg:px-5 lg:py-3 border rounded-2xl"
        >
          <div className="w-full flex justify-center items-center gap-1 lg:gap-2">
            <AccountCircleIcon fontSize="large" />
            <h3 className=" text-base lg:text-lg hover:underline">
              {loading ? "Loading..." : user?.name || "Guest"}
            </h3>
          </div>
          <ul className="w-full flex justify-between items-center">
            <li>
              <button
                disabled={logoutLoading}
                onClick={() => setShowProfileInfo(true)}
                className=" bg-black text-white px-2 py-1 lg:px-3 lg:py-2 rounded-2xl group hover:scale-110 transition duration-300"
              >
                My Profile Info
              </button>
            </li>
            <li>
              <Link
                href="/#contact"
                onClick={(event) => {
                  if (logoutLoading) {
                    event.preventDefault();
                  }
                  setShowAccModal(false);
                }}
                className="bg-black text-white px-2 py-1 lg:px-3 lg:py-2 rounded-2xl group hover:scale-110 transition duration-300"
              >
                My Requests
              </Link>
            </li>
          </ul>
          <ul className="w-full flex justify-between items-center">
            <li>
              <button
                disabled={logoutLoading}
                onClick={handleLogout}
                className=" bg-red-500 text-white px-2 py-1 lg:px-3 lg:py-2 rounded-2xl group hover:scale-110 transition duration-300"
              >
                {logoutLoading ? "Logging out..." : " Logout"}
              </button>
            </li>
            <li>
              <button
                disabled={logoutLoading}
                onClick={() => {
                  router.push("/admin/login");
                }}
                className=" bg-green-500 text-white px-2 py-1 lg:px-3 lg:py-2 rounded-2xl group hover:scale-110 transition duration-300"
              >
                Login as Admin
              </button>
            </li>
          </ul>
        </div>
      </div>
      {showProfileInfo && <Profile onClose={() => setShowProfileInfo(false)} />}
    </>
  );
};

export default Account;
