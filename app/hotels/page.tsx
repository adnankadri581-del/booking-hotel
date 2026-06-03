"use client";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
function HotelsContent() {
  const searchParams = useSearchParams();

  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkin");
  const checkOut = searchParams.get("checkout");
  const guests = searchParams.get("guests");
const router = useRouter();
const hotels = [
  {
    id: 1,
    name: "Grand Palace Hotel",
    location: destination,
    price: "$220",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945",
  },
  {
    id: 2,
    name: "Luxury Beach Resort",
    location: destination,
    price: "$310",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  },
  {
    id: 3,
    name: "Mountain View Retreat",
    location: destination,
    price: "$180",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
];

  return (
    <main className="min-h-screen bg-[#f6f6f6]">
      {/* Header */}

    <section className="relative h-[400px] overflow-hidden">
  <img
    src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
    className="absolute inset-0 w-full h-full object-cover"
    alt=""
  />

  <div className="absolute inset-0 bg-black/50" />

  <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center text-white">
    <h1 className="text-6xl font-bold mb-4">
      Hotels in {destination}
    </h1>

    <div className="flex gap-6 text-lg">
      <span>📅 {checkIn}</span>
      <span>📅 {checkOut}</span>
      <span>👥 {guests} Guests</span>
    </div>
  </div>
</section>


    <div className="flex gap-3 mb-8 flex-wrap">
  <button className="px-5 py-2 rounded-full bg-[#FF385C] text-white">
    All
  </button>

  <button className="px-5 py-2 rounded-full border">
    Resort
  </button>

  <button className="px-5 py-2 rounded-full border">
    Luxury
  </button>

  <button className="px-5 py-2 rounded-full border">
    Pool
  </button>
</div>


    {/* Results */}

<section className="max-w-7xl mx-auto px-6 py-20">
  <div className="flex justify-between items-center mb-12">
    <div>
      <p className="text-[#FF385C] font-semibold uppercase tracking-[4px] mb-2">
        Search Results
      </p>

      <h2 className="text-5xl font-bold">
        Available Stays
      </h2>
    </div>

    <p className="text-zinc-500 text-lg">
      {hotels.length} luxury properties found
    </p>
  </div>

  <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
    {hotels.map((hotel, index) => (
      <div
        key={index}
        className="
        relative
group
bg-white
rounded-[32px]
overflow-hidden
shadow-lg
hover:shadow-2xl
hover:-translate-y-3
duration-500
flex
flex-col
h-full
        "
      >
        {/* Featured Badge */}

        <div
          className="
          absolute
          top-4
          left-4
          z-20
          bg-white/95
          backdrop-blur-md
          rounded-full
          px-4
          py-2
          text-sm
          font-semibold
          shadow-lg
          "
        >
          ✨ Featured
        </div>

        {/* Rating */}

        <div
          className="
          absolute
          top-4
          right-4
          z-20
          bg-black/60
          backdrop-blur-md
          text-white
          rounded-full
          px-4
          py-2
          text-sm
          "
        >
          ⭐ {hotel.rating}
        </div>

        {/* Image */}

        <div className="overflow-hidden">
         <div className="relative overflow-hidden">
  <img
    src={hotel.image}
    alt={hotel.name}
    className="
    h-[280px]
    w-full
    object-cover
    group-hover:scale-110
    duration-700
    "
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
</div>
        </div>

        {/* Content */}

        <div className="p-7 flex flex-col flex-1">
          <h3 className="text-2xl font-bold mb-2">
            {hotel.name}
          </h3>

          <p className="text-zinc-500 mb-6">
            📍 {hotel.location}
          </p>

          {/* Amenities */}

          <div className="flex gap-3 flex-wrap mb-6">
            <span className="bg-zinc-100 px-3 py-1 rounded-full text-sm">
              🏊 Pool
            </span>

            <span className="bg-zinc-100 px-3 py-1 rounded-full text-sm">
              📶 WiFi
            </span>

            <span className="bg-zinc-100 px-3 py-1 rounded-full text-sm">
              🍽 Restaurant
            </span>
          </div>

          <div className="flex justify-between items-center mt-auto">
            <div>
              <p className="text-zinc-500 text-sm">
                Starting from
              </p>

              <h4 className="text-4xl font-bold text-[#FF385C]">
                {hotel.price}
              </h4>

              <p className="text-zinc-500 text-sm">
                / night
              </p>
            </div>

 <button
  onClick={() => router.push(`/hotels/${hotel.id}`)}
  className="
  px-8
  py-3
  rounded-full
  bg-[#FF385C]
  text-white
  font-semibold
  hover:bg-[#ff1f54]
  hover:scale-105
  duration-300
  "
>
  Book Now →
</button>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
    </main>
  );
}
export default function HotelsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HotelsContent />
    </Suspense>
  );
}