"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HostPage() {
  return (
    <main className="bg-[#f6f6f6]">

      {/* HERO */}

      <section className="relative min-h-screen flex items-center px-8 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-[1480px] mx-auto w-full">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="max-w-[700px]"
          >

            <span className="uppercase tracking-[4px] text-white/80">
              Become a Host
            </span>

            <h1 className="mt-6 text-white font-serif text-[90px] leading-[0.95]">
              Share Your
              <br />
              Space &
              <span className="text-[#FF385C]"> Earn</span>
            </h1>

            <p className="mt-8 text-white/80 text-xl leading-8">
              Turn your property into income. Welcome guests,
              create memorable experiences and grow your business
              with StayHub.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <button
                className="
                h-[64px]
                px-10
                rounded-full
                bg-[#FF385C]
                text-white
                font-medium
                "
              >
                Start Hosting
              </button>

              <Link href="/">
                <button
                  className="
                  h-[64px]
                  px-10
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  backdrop-blur-xl
                  text-white
                  "
                >
                  Back Home
                </button>
              </Link>

            </div>

          </motion.div>

        </div>
      </section>

      {/* STATS */}

      <section className="py-24 px-8">
        <div className="max-w-[1480px] mx-auto">

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "50K+",
                text: "Active Hosts",
              },
              {
                title: "190+",
                text: "Countries",
              },
              {
                title: "$2.1B+",
                text: "Host Earnings",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="
                bg-white
                rounded-[32px]
                p-10
                shadow-[0_20px_60px_rgba(0,0,0,.06)]
                "
              >
                <h3 className="text-6xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-zinc-500">
                  {item.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* BENEFITS */}

      <section className="pb-28 px-8">

        <div className="max-w-[1480px] mx-auto">

          <span className="text-[#FF385C] uppercase tracking-[4px] font-semibold">
            Why Host
          </span>

          <h2 className="mt-4 text-[72px] font-serif leading-none">
            Everything You Need
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-16">

            {[
              {
                title: "Extra Income",
                desc: "Earn money from your property with flexible hosting options.",
              },
              {
                title: "Global Reach",
                desc: "Connect with travelers from around the world.",
              },
              {
                title: "24/7 Support",
                desc: "Dedicated support whenever you need assistance.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="
                bg-white
                rounded-[32px]
                p-10
                shadow-[0_20px_60px_rgba(0,0,0,.06)]
                "
              >
                <h3 className="text-3xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-zinc-500 leading-7">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="pb-32 px-8">

        <div
          className="
          max-w-[1480px]
          mx-auto
          rounded-[50px]
          bg-black
          text-white
          p-16
          text-center
          "
        >
          <h2 className="text-[72px] font-serif leading-none">
            Ready to Start?
          </h2>

          <p className="mt-6 text-white/70 text-lg">
            Join thousands of successful hosts and start earning today.
          </p>

          <button
            className="
            mt-10
            h-[64px]
            px-12
            rounded-full
            bg-[#FF385C]
            text-white
            "
          >
            Become a Host
          </button>
        </div>

      </section>

    </main>
  );
}