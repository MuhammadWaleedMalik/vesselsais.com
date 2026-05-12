"use client";

import Image from "next/image";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";

// ============================================================================
// SINGLE IMAGE ARRAY - All 8 images come from this one array
// ============================================================================
const shipTrackingImages = [
  {
    id: 1,
    imageUrl: "/7.png",
    alt: "Live Ship Tracking Map",
  },
  {
    id: 2,
    imageUrl: "/8.png",
    alt: "Real Time Vessel Movement",
  },
  {
    id: 3,
    imageUrl: "/9.png",
    alt: "Cruise Ship Tracker",
  },
  {
    id: 4,
    imageUrl: "/10.png",
    alt: "Naval Fleet Tracking",
  },
  {
    id: 5,
    imageUrl: "/11.png",
    alt: "Container Ship Routes",
  },
  {
    id: 6,
    imageUrl: "/12.png",
    alt: "Tanker Vessel Tracking",
  },
  {
    id: 7,
    imageUrl: "/13.png",
    alt: "Ferry Tracker",
  },
  {
    id: 8,
    imageUrl: "/14.png",
    alt: "Port Traffic Monitor",
  },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function ShipTrackingPage() {
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      
      {/* Hero Section */}
      <div className="w-full" style={{ backgroundColor: SECONDARY_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center">
            Live Ship Tracking - Monitor Vessels in Real Time
          </h1>
          <p className="text-gray-300 text-center mt-2 text-sm">
            Track ships, cargo vessels, cruise liners, and naval fleets across the globe
          </p>
        </div>
      </div>

      {/* Main Content - 8 Simple Images (No shadows, no transitions, no clicks) */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {shipTrackingImages.map((image) => (
          <div key={image.id} className="mb-8">
            <Image
              src={image.imageUrl}
              alt={image.alt}
              width={1920}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}

        {/* Call to Action Section */}
        <div className="text-center mt-12 p-8 rounded" style={{ backgroundColor: SECONDARY_COLOR }}>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Want Real-Time Ship Tracking Alerts?
          </h2>
          <p className="text-gray-300 mb-6">
            Sign up for free to receive live vessel positions, port arrivals, and fleet updates
          </p>
          <a
            href="/register"
            className="inline-block px-8 py-3 rounded font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            Sign Up for Free →
          </a>
        </div>

      </div>
    </div>
  );
}