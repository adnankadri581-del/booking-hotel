"use client";

import { useParams } from "next/navigation";

export default function HotelDetailsPage() {
  const params = useParams();

  const hotels: any = {
    1: {
      name: "Grand Palace Hotel",
      location: "Bhopal",
      price: "$220",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      description:
        "Experience luxury living with stunning views, premium dining, infinity pool and world-class hospitality.",
    },

    2: {
      name: "Luxury Beach Resort",
      location: "Bhopal",
      price: "$310",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      description:
        "Relax in elegant suites with private balconies, spa treatments and breathtaking surroundings.",
    },

    3: {
      name: "Mountain View Retreat",
      location: "Bhopal",
      price: "$180",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      description:
        "Perfect escape with peaceful ambiance, modern rooms and unforgettable mountain-inspired interiors.",
    },
  };

  const hotel = hotels[params.id as string];

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
        Hotel Not Found
      </div>
    );
  }

  return (
<main className="bg-[#f8f8f8] min-h-screen">
    {/* Navbar */}

    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%]">
      <div className="bg-white rounded-full px-8 py-4 shadow-xl flex justify-between items-center">
        <h2 className="text-3xl font-bold text-[#FF385C]">
          StayHub
        </h2>

        <button className="bg-[#FF385C] text-white px-6 py-3 rounded-full">
          Book Now
        </button>
      </div>
    </header>

    {/* Hero */}

    <section className="relative h-[85vh] overflow-hidden">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 h-full flex items-end">
        <div className="max-w-7xl mx-auto px-6 pb-20 w-full text-white">
          <span className="bg-[#FF385C] px-5 py-2 rounded-full inline-block mb-5">
            ⭐ {hotel.rating}
          </span>

          <h1 className="text-7xl font-bold mb-4">
            {hotel.name}
          </h1>

          <p className="text-2xl">
            📍 {hotel.location}
          </p>
        </div>
      </div>
    </section>

    {/* Content */}

    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-[2fr_1fr] gap-12">

        {/* Left Side */}

        <div>

          {/* Highlights */}

          <div className="grid md:grid-cols-4 gap-5 mb-14">
            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold">4.9</h3>
              <p className="text-zinc-500">Guest Rating</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold">250+</h3>
              <p className="text-zinc-500">Reviews</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold">24/7</h3>
              <p className="text-zinc-500">Support</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold">5★</h3>
              <p className="text-zinc-500">Luxury Stay</p>
            </div>
          </div>

          {/* About */}

          <h2 className="text-5xl font-bold mb-6">
            About this stay
          </h2>

          <p className="text-zinc-600 text-xl leading-relaxed mb-14">
            {hotel.description}
          </p>

          {/* Amenities */}

          <h3 className="text-3xl font-bold mb-6">
            Amenities
          </h3>

          <div className="grid md:grid-cols-3 gap-5 mb-16">

            {[
              "🏊 Infinity Pool",
              "📶 Free WiFi",
              "🍽 Restaurant",
              "🚗 Parking",
              "💆 Spa",
              "🏋️ Gym",
            ].map((item) => (
              <div
                key={item}
                className="
                bg-white
                p-5
                rounded-3xl
                shadow-md
                hover:-translate-y-1
                hover:shadow-xl
                duration-300
                "
              >
                {item}
              </div>
            ))}
          </div>

          {/* Gallery */}

          <h3 className="text-3xl font-bold mb-6">
            Gallery
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[30px]"
              >
                <img
                  src={hotel.image}
                  alt=""
                  className="
                  h-[280px]
                  w-full
                  object-cover
                  hover:scale-110
                  duration-500
                  "
                />
              </div>
            ))}
          </div>
        </div>

        {/* Booking Card */}

        <div>
          <div
            className="
            bg-white
            rounded-[32px]
            p-8
            shadow-[0_20px_80px_rgba(0,0,0,.12)]
            sticky
            top-28
            "
          >
            <h3 className="text-5xl font-bold text-[#FF385C]">
              {hotel.price}
            </h3>

            <p className="text-zinc-500 mt-2 mb-8">
              per night
            </p>

            <div className="space-y-4 mb-8">
              <input
                type="date"
                className="w-full border rounded-2xl p-4"
              />

              <input
                type="date"
                className="w-full border rounded-2xl p-4"
              />

              <input
                type="number"
                placeholder="Guests"
                className="w-full border rounded-2xl p-4"
              />
            </div>

            <button
              className="
              w-full
              h-[64px]
              rounded-full
              bg-[#FF385C]
              text-white
              text-lg
              font-semibold
              hover:bg-[#ff1f54]
              hover:scale-[1.02]
              duration-300
              "
            >
              Reserve Now →
            </button>

            <p className="text-center text-zinc-500 mt-5">
              No charges yet
            </p>
          </div>
        </div>

      </div>
    </section>
  </main>
  );
}