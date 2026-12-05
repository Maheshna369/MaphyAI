import React from "react";
import Link from "next/link";
import Image from "next/image";
//main icons for mobile view
import HomeIcon from "@mui/icons-material/Home";
import {
  BriefcaseBusiness,
  MessageCircleQuestion,
  BadgeDollarSign,
  Quote,
  Send,
  ShoppingBag,
  ClipboardList,
  Truck,
  ReceiptText,
  ShieldCheck,
  FolderKanban,
  MessagesSquare,
} from "lucide-react";
import SettingsIcon from "@mui/icons-material/Settings";
//end

import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaReddit } from "react-icons/fa";
const Footer = () => {
  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund & Cancellation Policy", href: "/refund-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Grievance Redressal", href: "/grievance-redressal" },
  ];
  return (
    <footer className="relative w-screen h-auto lg:h-[50vh] flex flex-row lg:flex-col justify-between lg:justify-center items-center gap-5 lg:gap-10 bg-white px-8 pt-3 pb-18 mb-10 lg:m-0 lg:px-16 lg:pt-5 lg:pb-2">
      {/*this is upper section*/}
      <section className="w-full hidden lg:flex justify-between lg:justify-arouund items-center">
        <div className="w-1/4 flex flex-col justify-center items-start gap-1 lg:gap-3">
          <Link href={"/"}>
            <h1 className="font-extrabold text-xl lg:text-3xl flex justify-center items-center">
              Maphy
              <Image
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                src="/logo.svg"
                width={25}
                height={25}
                alt="Logo of Website"
              />
            </h1>
          </Link>
          <p className="text-sm hidden lg:flex lg:text-base font-normal text-gray-500">
            AI-powered website built to make businesses easier to trust, easier
            to choose, and easier to work with.
          </p>
        </div>
        <div className="w-3/4 flex flex-col lg:flex-row justify-around items-center gap-0 lg:gap-5">
          <div className="w-full lg:w-1/3 flex flex-row lg:flex-col justify-center items-center gap-1 lg:gap-3">
            <h3 className="font-bold text-start text-base lg:text-lg">
              Quick Links
            </h3>
            <ul className="flex flex-row lg:flex-col justify-center items-start gap-1 lg:gap-2">
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href="/">
                  <span className="lg:hidden">
                    <HomeIcon />
                  </span>
                  <span className="hidden lg:flex">Home</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"#services"}>
                  <BriefcaseBusiness className="lg:hidden" />
                  <span className="hidden lg:flex">Services</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"#pricing"}>
                  <BadgeDollarSign className="lg:hidden" />
                  <span className="hidden lg:flex">Pricing</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"#testimonials"}>
                  <Quote className="lg:hidden" />
                  <span className="hidden lg:flex">Testimonials</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"#contact"}>
                  <Send className="lg:hidden" />
                  <span className="hidden lg:flex">Contact</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="w-full lg:w-1/3 flex flex-row lg:flex-col justify-center items-center gap-1 lg:gap-3">
            {" "}
            <h3 className="font-bold text-start text-base lg:text-lg">
              Profile Links
            </h3>
            <ul className="flex flex-row lg:flex-col justify-center items-start gap-2">
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={""}>
                  <ShoppingBag className="lg:hidden" />
                  <span className="hidden lg:flex">My Orders</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={""}>
                  <ClipboardList className="lg:hidden" />
                  <span className="hidden lg:flex">My Requests</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={""}>
                  <Truck className="lg:hidden" />
                  <span className="hidden lg:flex">Order Status</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={""}>
                  <ReceiptText className="lg:hidden" />
                  <span className="hidden lg:flex">Invoices</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={""}>
                  <MessageCircleQuestion className="lg:hidden" />
                  <span className="hidden lg:flex">Query</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="w-full lg:w-1/3 flex flex-row lg:flex-col justify-center items-center gap-1 lg:gap-3">
            {" "}
            <h3 className="font-bold text-start text-base lg:text-lg">
              Admin Links
            </h3>
            <ul className="flex flex-row lg:flex-col justify-center items-start gap-2">
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"/admin/login"}>
                  <ShieldCheck className="lg:hidden" />
                  <span className="hidden lg:flex">Admin Login</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"/admin/home"}>
                  <span className="lg:hidden">
                    <HomeIcon />
                  </span>
                  <span className="hidden lg:flex">Home</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"/admin/projects"}>
                  <FolderKanban size={10} className="lg:hidden" />
                  <span className="hidden lg:flex">Projects</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"/admin/messages"}>
                  <MessagesSquare className="lg:hidden" />
                  <span className="hidden lg:flex">Messages</span>
                </Link>
              </li>
              <li className="text-gray-700 hover:text-blue-600 hover:scale-110 transition duration-200">
                <Link href={"/admin/settings"}>
                  <span className="lg:hidden">
                    <SettingsIcon />
                  </span>
                  <span className="hidden lg:flex">Settings</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="absolute bottom-5 lg:w-full flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-3 lg:px-16">
        <div className="hidden lg:flex justify-center items-center gap-3">
          {[
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/maheshnayak-dev",
              icon: <FaLinkedin className="w-10 h-10 text-blue-600 text-xl" />,
            },
            {
              label: "Instagram",
              href: "https://www.instagram.com/iammahesh.dev/",
              icon: (
                <FaInstagramSquare className="w-10 h-10 text-pink-600 text-xl" />
              ),
            },
            {
              label: "Facebook",
              href: "https://www.facebook.com/maheshnayakfreelancer/",
              icon: <FaFacebook className="w-10 h-10 text-blue-600 text-xl" />,
            },
            {
              label: "Twitter",
              href: "https://x.com/maheshnayak_dev",
              icon: (
                <FaSquareXTwitter className="w-10 h-10 text-black text-xl" />
              ),
            },
            {
              label: "Reddit",
              href: "https://www.reddit.com/user/maheshnayak_dev/",
              icon: <FaReddit className="w-10 h-10 text-orange-600 text-xl" />,
            },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-120 transition duration-350"
            >
              {social.icon}
            </a>
          ))}
        </div>
        <div className="flex justify-center items-center gap-3 lg:gap-5 text-sm text-gray-500">
          {legalLinks.map((legalLink) => {
            return (
              <Link
                key={legalLink.label}
                className={"hover:text-blue-600"}
                href={legalLink.href}
              >
                {legalLink.label}
              </Link>
            );
          })}
          <p className="hidden lg:flex">
            &copy;{" "}
            {new Date().getFullYear() === 2026
              ? new Date().getFullYear()
              : `2026-${new Date().getFullYear()}`}{" "}
            MaphyAI. All rights reserved.
          </p>
        </div>
        <p className="flex lg:hidden">
          &copy;{" "}
          {new Date().getFullYear() === 2026
            ? new Date().getFullYear()
            : `2026-${new Date().getFullYear()}`}{" "}
          MaphyAI. All rights reserved.
        </p>
      </section>
    </footer>
  );
};

export default Footer;
