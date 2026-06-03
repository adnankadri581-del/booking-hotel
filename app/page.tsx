"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import debounce from "lodash.debounce";
import { useMemo } from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Home() {
  const { scrollY } = useScroll();

  const heroY = useTransform(scrollY, [0, 700], [0, 0]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 1]);

  const [showStories, setShowStories] = useState(false);
const router = useRouter();
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Destinations", href: "#destinations" },
    { name: "Hotels", href: "#hotels" },
    { name: "Experiences", href: "#experiences" },
    { name: "Contact", href: "#footer" },
  ];

  const handleScroll = (id: string) => {
    const element = document.querySelector(id);

    if (element) {
      const headerOffset = 110;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;

      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };
const [destination, setDestination] = useState("");
const [checkIn, setCheckIn] = useState("");
const [checkOut, setCheckOut] = useState("");
const [guests, setGuests] = useState("");
const [suggestions, setSuggestions] = useState<any[]>([]);
const searchLocation = async (value: string) => {
  setDestination(value);

  console.log("Searching:", value);

  if (value.length < 2) {
    setSuggestions([]);
    return;
  }

try {
  const res = await fetch(`/api/locations?q=${value}`);

  const data = await res.json();

  console.log("API Response:", data);

  setSuggestions(
    data.filter(
      (item: any, index: number, self: any[]) =>
        index ===
        self.findIndex(
          (t: any) =>
            t.display_name.split(",")[0] ===
            item.display_name.split(",")[0]
        )
    )
  );
} 
  catch (error) {
    console.error("API Error:", error);
  }
};
const debouncedSearch = useMemo(
  () =>
    debounce((value: string) => {
      searchLocation(value);
    }, 500),
  []
);
const handleSearch = () => {
  if (!destination.trim()) {
    alert("Please enter a destination");
    return;
  }

  router.push(
    `/hotels?destination=${destination}&checkin=${checkIn}&checkout=${checkOut}&guests=${guests}`
  );
};
  return (
<main className="overflow-x-hidden bg-[#f6f6f6]">

{/* HEADER */}

<header className="fixed top-3 left-0 right-0 z-[999]">
  <div className="max-w-[1480px] mx-auto px-8">

    <motion.div
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="
      h-[74px]
      rounded-[34px]
      bg-white/90
      backdrop-blur-[40px]
      shadow-[0_20px_60px_rgba(0,0,0,.08)]
      px-14
      flex
      items-center
      justify-between
      "
    >

      {/* LOGO */}

      <a
        href="#home"
        className="flex items-center gap-3"
      >
        <div className="w-3 h-3 rounded-full bg-[#FF385C]" />

        <div className="text-[38px] font-black text-[#FF385C]">
          StayHub
        </div>
      </a>

      {/* NAVIGATION */}

<nav className="flex items-center gap-14">
  {navLinks.map((item) => (
    <button
      key={item.name}
      onClick={() => handleScroll(item.href)}
    >
      {item.name}
    </button>
  ))}
</nav>

      {/* RIGHT SIDE */}

      <div className="flex items-center gap-6">

  <Link
  href="/login"
  className="
  text-[16px]
  text-zinc-700
  hover:text-[#FF385C]
  duration-300
  "
>
  Login
</Link>

<Link
  href="/host"
  className="
  h-[56px]
  px-10
  rounded-full
  bg-[#FF385C]
  text-white
  flex
  items-center
  justify-center
  hover:scale-105
  duration-300
  "
>
  Start Hosting
</Link>

      </div>

    </motion.div>

  </div>
</header>

{/* HERO */}

<section id="home" className="pt-[128px]
  pb-[24px]">

  <div className="px-[18px]">

    <motion.div
      style={{
        scale: heroScale,
      }}
      className="
      relative
      w-full
      h-[840px]
      rounded-[34px]
      shadow-[0_60px_140px_rgba(0,0,0,.16)]
    "
    >

      {/* BG */}

      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=3200&q=100"
        alt=""
        className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        object-[center_35%]
      "
      />

      {/* overlays */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-black/62
        via-black/18
        to-transparent
      "
      />

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-t
        from-black/30
        to-transparent
      "
      />

      {/* glow */}

      <div
        className="
        absolute
        left-[6%]
        top-[8%]
        w-[640px]
        h-[640px]
        rounded-full
        bg-[#FF385C]/10
        blur-[200px]
      "
      />

      {/* LEFT SLIDER */}

      <div className="absolute left-[62px] top-[300px] z-30">

        <div className="text-white text-[13px]">
          01
        </div>

        <div className="relative mt-4 w-[2px] h-[160px] bg-white/20">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[8px] h-[8px] rounded-full bg-[#FF385C]" />

          <div className="absolute top-[44px] left-1/2 -translate-x-1/2 w-[6px] h-[6px] rounded-full bg-white" />

          <div className="absolute top-[88px] left-1/2 -translate-x-1/2 w-[6px] h-[6px] rounded-full bg-white" />

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[18px] h-[18px] rounded-full bg-[#FF385C]/20" />

        </div>

      </div>

      {/* CONTENT */}

      <div
        className="
        absolute
        left-[160px]
        top-[150px]
        z-30
        max-w-[560px]
        text-white
      "
      >

        <div
          className="
          inline-flex
          px-6
          py-3
          rounded-full
          bg-white/10
          backdrop-blur-xl
          mb-10
        "
        >
          ✦ Luxury stays • curated for you
        </div>

        <h1
          className="
          font-serif
          text-[92px]
          leading-[0.92]
          tracking-[-3px]
          font-light
        "
        >
          Not sure
          <br />
          where to
          <span className="text-[#FF6B87]">
            {" "}go?
          </span>
        </h1>

        <p
          className="
          mt-8
          text-[24px]
          leading-[1.7]
          max-w-[480px]
        "
        >
          Discover exceptional places to stay and unforgettable experiences.
        </p>

        <div className="flex gap-5 mt-12">

          <button
            className="
            h-[68px]
            px-11
            rounded-full
            bg-[#FF385C]
            text-white
            shadow-[0_24px_70px_rgba(255,56,92,.45)]
          "onClick={() => handleScroll("#hotels")}
          >
            Start Exploring
          </button>

         <button
  onClick={() => setShowStories(true)}
  className="
  h-[68px]
  px-11
  rounded-full
  border
  border-white/20
  bg-white/10
  backdrop-blur-xl
  text-white
  hover:bg-white/20
  duration-300
  "
>
  ▶ Watch Stories
</button>

        </div>

      </div>

      {/* STATS */}

      <div className="absolute right-[110px] top-[230px] space-y-5 z-30">

        {[
          ["50K+","Luxury stays"],
          ["190+","Countries"]
        ].map(([n,t])=>(
          <div
            key={n}
            className="
            w-[220px]
            rounded-[30px]
            bg-[#4c2d28]/35
            backdrop-blur-[40px]
            p-8
            text-white
          "
          >
            <div className="text-[34px] font-semibold">
              {n}
            </div>

            <div className="mt-2">
              {t}
            </div>

          </div>
        ))}

      </div>

      {/* SEARCH */}

 <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[92%] max-w-[1500px] z-30">
  <div className="bg-white/95 backdrop-blur-xl rounded-[40px] shadow-[0_35px_100px_rgba(0,0,0,.12)] overflow-visible grid md:grid-cols-4">

    <div className="p-8 border-b md:border-b-0 md:border-r border-zinc-200">
      <p className="text-sm font-semibold text-zinc-900 mb-3">
        Where
      </p>
<div className="relative">
  <input
    type="text"
    placeholder="Search destinations"
    value={destination}
 onChange={(e) => {
  setDestination(e.target.value);
  debouncedSearch(e.target.value);
}}
    className="w-full outline-none"
  />

  {suggestions.length > 0 && (
    <div className="absolute left-0 top-full w-full bg-white rounded-2xl shadow-2xl mt-2 z-[9999] border">
      {suggestions.map((item) => (
        <div
          key={item.place_id}
          className="p-4 border-b hover:bg-zinc-100 cursor-pointer"
          onClick={() => {
            setDestination(item.display_name);
            setSuggestions([]);
          }}
        >
          {item.display_name}
        </div>
      ))}
    </div>
  )}
</div>
    </div>

    <div className="p-8 border-b md:border-b-0 md:border-r border-zinc-200">
      <p className="text-sm font-semibold text-zinc-900 mb-3">
        Check In
      </p>

      <input
        type="date"
        value={checkIn}
        onChange={(e) => setCheckIn(e.target.value)}
        className="w-full bg-transparent outline-none text-zinc-700 text-lg"
      />
    </div>

    <div className="p-8 border-b md:border-b-0 md:border-r border-zinc-200">
      <p className="text-sm font-semibold text-zinc-900 mb-3">
        Check Out
      </p>

      <input
        type="date"
        value={checkOut}
        onChange={(e) => setCheckOut(e.target.value)}
        className="w-full bg-transparent outline-none text-zinc-700 text-lg"
      />
    </div>

    <div className="p-8 flex items-center justify-between gap-4">
      <div className="flex-1">
        <p className="text-sm font-semibold text-zinc-900 mb-3">
          Guests
        </p>

        <input
          type="number"
          min="1"
          max="20"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full bg-transparent outline-none text-zinc-700 text-lg"
        />
      </div>

      <button
        type="button"
        onClick={handleSearch}
        className="
          shrink-0
          w-[78px]
          h-[78px]
          rounded-full
          bg-[#FF385C]
          text-white
          text-2xl
          flex
          items-center
          justify-center
          shadow-[0_20px_40px_rgba(255,56,92,.35)]
          hover:scale-105
          hover:bg-[#ff1f54]
          duration-300
        "
      >
        🔍
      </button>
    </div>

  </div>
</div>

    </motion.div>

  </div>

</section>




{/* POPULAR DESTINATIONS */}

<section
  id="destinations"
  className="relative py-32 px-8 scroll-mt-32 py-32 px-8"
>
  {/* Glow */}

  <div
    className="
    absolute
    top-0
    left-0
    w-[500px]
    h-[500px]
    bg-[#FF385C]/5
    rounded-full
    blur-[180px]
    pointer-events-none
    "
  />

  <div className="max-w-[1480px] mx-auto">

    {/* HEADER */}

    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex items-end justify-between mb-20"
    >

      <div>

        <span className="text-[#FF385C] font-semibold tracking-[4px] uppercase">
          Destinations
        </span>

        <h2 className="mt-5 xl:text-[72px] md:text-[56px] text-[42px] leading-[0.95] font-serif text-zinc-900">
          Popular Destinations
        </h2>

        <p className="mt-6 text-zinc-500 text-[20px] leading-[1.7] max-w-[650px]">
          Discover the most loved places around the world and
          experience unforgettable luxury stays and unique travel
          experiences.
        </p>

      </div>

      <button
        className="
        group
        h-[60px]
        px-10
        rounded-full
        border
        border-zinc-300
        hover:bg-black
        hover:text-white
        duration-300
        flex
        items-center
        gap-3
        "
      >
        View All

        <span className="group-hover:translate-x-1 duration-300">
          →
        </span>

      </button>

    </motion.div>

    {/* DESTINATIONS GRID */}

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="
      grid
      xl:grid-cols-4
      md:grid-cols-2
      grid-cols-1
      gap-8
      "
    >

      {[
        {
          title: "Maldives",
          stays: "1,200+ stays",
          price: "From $299",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",
        },
        {
          title: "Dubai",
          stays: "2,400+ stays",
          price: "From $249",
          rating: "4.8",
          image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200",
        },
        {
          title: "Bali",
          stays: "1,800+ stays",
          price: "From $189",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
        },
        {
          title: "Paris",
          stays: "3,100+ stays",
          price: "From $329",
          rating: "4.8",
          image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",
        },
      ].map((item) => (

        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{
            y: -16,
            scale: 1.02,
          }}
          transition={{ duration: 0.35 }}
          className="
          group
          relative
          md:h-[620px]
          h-[500px]
          rounded-[40px]
          overflow-hidden
          cursor-pointer
          shadow-[0_30px_80px_rgba(0,0,0,.08)]
          "
        >

          <img
            src={item.image}
            alt={item.title}
            className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            transition-all
            duration-700
            group-hover:scale-110
            "
          />

          <div
            className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black
            via-black/20
            to-transparent
            "
          />

          {/* Popular Badge */}

          <div
            className="
            absolute
            top-6
            left-6
            px-4
            py-2
            rounded-full
            bg-white/10
            backdrop-blur-xl
            text-white
            text-sm
            border
            border-white/10
            "
          >
            Popular
          </div>

          {/* Rating */}

          <div
            className="
            absolute
            top-6
            right-6
            px-4
            py-2
            rounded-full
            bg-white/15
            backdrop-blur-xl
            text-white
            text-sm
            border
            border-white/10
            "
          >
            ⭐ {item.rating}
          </div>

          {/* Content */}

          <div className="absolute bottom-8 left-8 right-8 text-white">

            <h3 className="text-[42px] font-semibold">
              {item.title}
            </h3>

            <p className="mt-2 text-white/80">
              {item.stays}
            </p>

            <div className="flex items-center justify-between mt-5">

              <span className="font-medium">
                {item.price}/night
              </span>

              <div
                className="
                w-14
                h-14
                rounded-full
                bg-white/10
                backdrop-blur-xl
                flex
                items-center
                justify-center
                group-hover:translate-x-1
                duration-300
                "
              >
                ↗
              </div>

            </div>

          </div>

        </motion.div>

      ))}

    </motion.div>

  </div>
</section>

<AnimatePresence>
  {showStories && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="
      fixed
      inset-0
      z-[9999]
      bg-black/80
      backdrop-blur-md
      flex
      items-center
      justify-center
      px-4
      "
      onClick={() => setShowStories(false)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="
        relative
        w-full
        max-w-[900px]
        rounded-[32px]
        overflow-hidden
        bg-zinc-900
        "
      >
        <button
          onClick={() => setShowStories(false)}
          className="
          absolute
          top-5
          right-5
          z-20
          w-10
          h-10
          rounded-full
          bg-white/20
          text-white
          "
        >
          ✕
        </button>

        <div className="aspect-video">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/Scxs7L0vhZ4"
            title="Travel Story"
            allowFullScreen
          />
        </div>

        <div className="p-8">
          <h3 className="text-white text-3xl font-semibold mb-3">
            Luxury Travel Stories
          </h3>

          <p className="text-zinc-400">
            Discover amazing destinations, luxury stays and unforgettable travel experiences around the world.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
</main>
);

}