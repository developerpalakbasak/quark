"use client"
import { Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import axiosInstance from './../../components/utils/axiosInstance';

const Login = () => {

const githubAuthHandler = () => {
  window.location.href = `${process.env.NEXT_PUBLIC_SERVER_URL}/auth/github`;
};

  return (
    <div className="bg-zinc-900 min-h-screen">
      <div className="flex justify-center items-center min-h-[90vh] px-4">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-zinc-800 rounded-xl py-10 px-6 sm:px-8 shadow-lg">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Link href="/" className="flex items-end space-x-1">
              <Image
                src="/logo_white.svg"
                width={40}
                height={40}
                alt="Quark Logo"
              />
              <span className="text-2xl pt-1 font-bold text-white">uark</span>
            </Link>
          </div>

          {/* Github Button */}
          <button onClick={githubAuthHandler} className="w-full bg-zinc-950/75 text-white flex justify-center items-center gap-2 py-3 rounded-md hover:bg-zinc-950 transition duration-200 cursor-pointer">
            <Github size={20} />
            <span className="font-medium">Continue with Github</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
