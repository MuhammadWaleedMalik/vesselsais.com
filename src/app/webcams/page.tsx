"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";

// ============================================================================
// SINGLE IMAGE ARRAY - All 8 webcam images come from this one array
// ============================================================================
const webcamImages = [
  {
    id: 1,
    imageUrl: "/15.png",
    alt: "Port Webcam Live View",
  },
  {
    id: 2,
    imageUrl: "/16.png",
    alt: "Cruise Ship Terminal Webcam",
  },
  {
    id: 3,
    imageUrl: "/17.png",
    alt: "Harbor Entrance Webcam",
  },
  {
    id: 4,
    imageUrl: "/18.png",
    alt: "Marina Live Webcam",
  },
  {
    id: 5,
    imageUrl: "/19.png",
    alt: "Shipping Channel Webcam",
  }
   
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function WebcamPage() {
  const router = useRouter();

  const handleImageClick = () => {
    router.push("/register");
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      
      {/* Hero Section */}
      <div className="w-full" style={{ backgroundColor: SECONDARY_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center">
            Live Webcams - Watch Ships & Ports in Real Time
          </h1>
          <p className="text-gray-300 text-center mt-2 text-sm">
            View live streaming webcams from ports, harbors, and shipping channels around the world
          </p>
        </div>
      </div>

      {/* Main Content - 8 Clickable Images (No shadows, no transitions) */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {webcamImages.map((image) => (
          <div 
            key={image.id} 
            className="mb-8 cursor-pointer"
            onClick={handleImageClick}
          >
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
            Want Access to Premium Webcams?
          </h2>
          <p className="text-gray-300 mb-6">
            Sign up for free to unlock HD webcams, save your favorite views, and get alerts when ships arrive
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