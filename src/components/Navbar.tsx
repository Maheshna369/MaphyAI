"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useRouter } from "next/navigation";
import { UserContext } from "../contexts/user.context";
import Account from "./Modals/Account";
import SignIn from "./Modals/SignIn";
const Navbar = () => {
  const router = useRouter();
  const userContext = useContext(UserContext);
  const [showAccModal, setShowAccModal] = useState<boolean>(false);
  const [showSUModal, setShowSUModal] = useState<boolean>(false);
  const { user, setUser, loading, setLoading } = userContext!;
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (currentScrollY > lastScrollY && currentScrollY > 120) {
            setShow(false); // scroll down
          } else {
            setShow(true); // scroll up
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  const navLinks = [
    { label: "Services/Features", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <>
      <header
        className={`fixed top-3 lg:top-5 inset-x-0 mx-auto z-20 w-[80%] lg:w-[80%] h-14 lg:h-16 px-3 lg:px-5 bg-white text-gray-700 rounded-2xl shadow-md flex justify-between lg:justify-evenly items-center lg:transition-transform lg:duration-500 lg:ease-in-out ${show ? "lg:translate-y-0" : "lg:-translate-y-21"}`}
      >
        <div>
          <Link href={"/"}>
            <h1 className="font-extrabold text-2xl flex justify-center items-center">
              Maphy
              <Image
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                src="/logo.svg"
                width={20}
                height={20}
                alt="Logo of Website"
              />
            </h1>
          </Link>
        </div>
        <nav className="lg:w-[80%] flex justify-end lg:justify-between items-center font-normal text-lg">
          <ul className="h-12 lg:h-auto fixed bottom-0 inset-x-0 z-20 rounded-2xl mx-11 mb-3 lg:m-0 shadow-md  lg:rounded-none lg:shadow-none flex justify-around gap-1 border-t border-gray-300 lg:border-gray-200 bg-white px-2 py-3 text-sm lg:static lg:inset-auto lg:z-auto lg:w-[85%] lg:justify-center lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0 lg:text-lg">
            {navLinks.map((navlink, index) => {
              return (
                <li
                  key={index}
                  // onClick={handleClick}
                  className="relative pb-1 transition-colors duration-200 
  hover:text-blue-600 dark:hover:text-blue-400 
  after:absolute after:left-0 after:bottom-0 
  after:h-0.5 after:w-0 
  after:bg-blue-600 dark:after:bg-blue-400 
  after:transition-all after:duration-300 
  hover:after:w-full"
                >
                  <Link href={navlink.href}>{navlink.label}</Link>
                </li>
              );
            })}
          </ul>
          {loading ? (
            <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          ) : user ? (
            <button
              onClick={() => setShowAccModal(true)}
              aria-label={`Account of ${user.name}`}
              className="relative flex items-center justify-evenly gap-2 px-6 py-3 rounded-2xl bg-black text-white overflow-hidden group hover:scale-110 transition duration-200"
            >
              <AccountCircleIcon className="text-white text-xl" />
              <span className="relative z-10">{user.name.split(" ")[0]}</span>
            </button>
          ) : (
            <button
              onClick={() => setShowSUModal(true)}
              className="relative inline-flex items-center justify-center px-6 py-3 rounded-2xl text-white overflow-hidden group hover:scale-110 transition duration-200"
            >
              <span className="relative z-10">Sign In</span>

              {/* animated border */}
              <span className="absolute inset-0 rounded-2xl p-[1.5px] bg-[conic-gradient(from_0deg,transparent, #facc15, transparent)] opacity-0 group-hover:opacity-100 animate-spin-slow transition"></span>

              {/* inner background */}
              <span className="absolute inset-0.5 rounded-2xl bg-black"></span>
            </button>
          )}
        </nav>
      </header>
      {showAccModal && (
        <Account
          showAccModal={showAccModal}
          setShowAccModal={setShowAccModal}
          user={user}
          setUser={setUser}
          loading={loading}
          setLoading={setLoading}
        />
      )}
      {showSUModal && (
        <SignIn showSUModal={showSUModal} setShowSUModal={setShowSUModal} />
      )}
    </>
  );
};

export default Navbar;
