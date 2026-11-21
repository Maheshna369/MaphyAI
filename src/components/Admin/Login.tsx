"use client";
import React, { useContext, useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockIcon from "@mui/icons-material/Lock";
import HistoryIcon from "@mui/icons-material/History";
import axios from "axios";
import { AdminContext } from "@/src/contexts/admin.context";
import { useRouter } from "next/navigation";
const Login = () => {
  const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;
  const router = useRouter();
  const adminContext = useContext(AdminContext);
  const admin = adminContext?.admin;
  const setAdmin = adminContext?.setAdmin;
  const [totalAttempts, setTotalAttempts] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [errorTimeout, setErrorTimeout] = useState<number | null>(null);
  const [credentials, setCredentials] = useState<{
    username: string;
    password: string;
  }>({
    username: "",
    password: "",
  });
  const handleAdminLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Implement Admin Login Logic Here
    try {
      setLoading(true);
      if (!credentials.username.trim() || !credentials.password.trim()) {
        setError("Please fill in all fields");
        setLoading(false);
        return;
      }
      console.log("Admin Login Attempted");
      const response = await axios.post(
        `${backendUri}/api/admin/login`,
        { username: credentials.username, password: credentials.password },
        { withCredentials: true },
      );
      const data = response.data;
      if (response.status === 200) {
        if (data.success && setAdmin) {
          setAdmin({
            name: data.admin.name,
            username: data.admin.username,
            email: data.admin.email,
            adminType: data.admin.adminType,
            displayPicture: data.admin.displayPicture,
            createdAt: data.admin.createdAt || null,
            updatedAt: data.admin.updatedAt || null,
          });
          setCredentials({ username: "", password: "" });
          setError(null);
          router.replace("/admin/home");
        } else {
          localStorage.setItem(
            "adminLoginAttempts",
            totalAttempts ? (parseInt(totalAttempts) + 1).toString() : "1",
          );
          setError(data.message || "Login failed");
          setCredentials({ username: "", password: "" });
        }
      } else {
        setError(data.message || "Login failed");
        setCredentials({ username: "", password: "" });
      }
    } catch (error) {
      console.error("Admin Login Error: ", error);
      setError("An error occurred while logging in");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const attempts = localStorage.getItem("adminLoginAttempts");
    setTotalAttempts(attempts);
  }, []);
  useEffect(() => {
    if (error) {
      setErrorTimeout(5); // Reset clock when error appears

      const timer = setInterval(() => {
        setErrorTimeout((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);

      const autoHide = setTimeout(() => {
        setError(null);
        setCredentials({ username: "", password: "" });
      }, 5000);

      return () => {
        clearInterval(timer);
        clearTimeout(autoHide);
      };
    }
  }, [error]);

  return (
    <>
      <div
        className={`w-1/2 ${error || 3 - parseInt(totalAttempts || "0") < 3 || parseInt(totalAttempts || "0") >= 3 ? "h-auto" : "h-1/2"} flex flex-col justify-center items-center gap-3 bg-white text-black rounded-2xl px-5 py-3`}
      >
        <div className="flex flex-col justify-center items-center gap-4 ">
          <h3 className="text-black font-bold text-3xl">Admin Login</h3>
          <p className="text-black font-normal">
            Please enter your credentials to access the admin panel.
          </p>
          {totalAttempts &&
            3 - parseInt(totalAttempts || "0") >= 2 &&
            3 - parseInt(totalAttempts || "0") < 3 && (
              <p className="text-yellow-500">
                You have {3 - parseInt(totalAttempts || "0")} attempts left.
              </p>
            )}
          {totalAttempts && parseInt(totalAttempts || "0") >= 3 && (
            <p className="text-red-500">
              You have exceeded the maximum number of login attempts. Try again
              tomorrow.
            </p>
          )}
          {error && (
            <p className="text-red-500">{error + ` (${errorTimeout})`}</p>
          )}
        </div>
        <form
          className="flex flex-col justify-center items-center gap-3"
          onSubmit={(e) => handleAdminLogin(e)}
        >
          <div className="flex flex-col justify-center items-start gap-3">
            <label className="text-black font-medium" htmlFor="username">
              Username
            </label>
            <input
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              id="username"
              value={credentials?.username}
              onChange={(e) =>
                setCredentials((prev) => {
                  return { ...prev, username: e.target.value };
                })
              }
              disabled={parseInt(totalAttempts || "0") >= 3 || loading}
            />
          </div>
          <div className="flex flex-col justify-center items-start gap-3">
            <label className="text-black font-medium" htmlFor="password">
              Password
            </label>
            <div className="relative flex justify-center items-center">
              <input
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                type={showPassword ? "text" : "password"}
                id="password"
                value={credentials?.password}
                onChange={(e) =>
                  setCredentials((prev) => {
                    return { ...prev, password: e.target.value };
                  })
                }
                disabled={parseInt(totalAttempts || "0") >= 3 || loading}
              />
              <button
                type="button"
                disabled={parseInt(totalAttempts || "0") >= 3 || loading}
                className="absolute right-2 cursor-pointer"
              >
                {showPassword ? (
                  <VisibilityOffIcon onClick={() => setShowPassword(false)} />
                ) : (
                  <VisibilityIcon onClick={() => setShowPassword(true)} />
                )}
              </button>
            </div>
          </div>
          <div className="flex justify-center items-center gap-4">
            <button
              type="button"
              disabled={parseInt(totalAttempts || "0") >= 3 || loading}
              onClick={() => {
                setShowPassword(false);
                setError("");
                setCredentials({ username: "", password: "" });
              }}
              className="bg-blue-500 text-white px-5 py-3 flex justify-center items-center gap-1 rounded-2xl group hover:scale-110 transition duration-500"
            >
              <HistoryIcon /> Reset
            </button>
            <button
              type="submit"
              disabled={parseInt(totalAttempts || "0") >= 3 || loading}
              className="bg-blue-500 text-white px-5 py-3 flex justify-center items-center gap-1 rounded-2xl group hover:scale-110 transition duration-500"
            >
              {loading ? (
                <>Please wait...</>
              ) : (
                <>
                  {" "}
                  <LockIcon /> Login
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
