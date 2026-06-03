"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6] flex items-center justify-center px-6 py-20">
      <div className="grid lg:grid-cols-2 w-full max-w-[1400px] overflow-hidden rounded-[40px] shadow-[0_30px_80px_rgba(0,0,0,.08)] bg-white">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .7 }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1800"
            alt="Luxury Resort"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 text-white px-16">
            <span className="uppercase tracking-[4px] text-sm">
              Welcome Back
            </span>

            <h1 className="mt-5 text-6xl font-serif leading-[1]">
              Luxury Stays
              <br />
              Await You
            </h1>

            <p className="mt-6 text-white/80 text-lg max-w-md">
              Sign in to discover premium destinations,
              exclusive experiences and unforgettable stays.
            </p>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .7 }}
          className="p-8 lg:p-16 flex flex-col justify-center"
        >
          <Link
            href="/"
            className="text-[#FF385C] text-4xl font-black mb-12"
          >
            StayHub
          </Link>

          <h2 className="text-5xl font-bold text-zinc-900">
            Login
          </h2>

          <p className="mt-4 text-zinc-500">
            Enter your details to access your account.
          </p>

          <form className="mt-10 space-y-5">

            <div>
              <label className="block text-sm text-zinc-600 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                className="
                w-full
                h-14
                px-5
                rounded-2xl
                border
                border-zinc-300
                outline-none
                focus:border-[#FF385C]
                "
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-600 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                className="
                w-full
                h-14
                px-5
                rounded-2xl
                border
                border-zinc-300
                outline-none
                focus:border-[#FF385C]
                "
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="text-[#FF385C]"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="
              w-full
              h-14
              rounded-2xl
              bg-[#FF385C]
              text-white
              font-medium
              hover:scale-[1.02]
              duration-300
              "
            >
              Sign In
            </button>
          </form>

          <div className="relative my-8">
            <div className="border-t border-zinc-200" />

            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-4 text-zinc-400 text-sm">
              OR
            </span>
          </div>

          <div className="space-y-4">
            <button className="w-full h-14 rounded-2xl border border-zinc-300">
              Continue with Google
            </button>

            <button className="w-full h-14 rounded-2xl border border-zinc-300">
              Continue with Apple
            </button>
          </div>

          <p className="mt-8 text-center text-zinc-500">
            Don't have an account?{" "}
            <span className="text-[#FF385C] cursor-pointer">
              Sign Up
            </span>
          </p>
        </motion.div>
      </div>
    </main>
  );
}