
"use client";

import { useState } from "react";

const images = [
  "/images/marquee/m7.jpeg",
  "/images/marquee/m6.jpeg",
  "/images/marquee/m5.jpeg",
  "/images/marquee/m4.jpeg",
  "/images/marquee/m3.jpeg",
  "/images/marquee/m1.jpeg",
  "/images/marquee/m2.jpeg",
  "/images/marquee/m8.jpeg",
  "/images/marquee/m9.jpeg",
];

export default function Marquee() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="w-full overflow-hidden py-8">

      {/* Running Images */}
      <div
        className="flex w-max"
        style={{ animation: "imageMove 20s linear infinite" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.animationPlayState = "running";
        }}
      >
        {[...images, ...images].map((image, index) => (
          <div
            key={index}
            className="h-[430px] w-[380px] shrink-0 px-2"
          >
            <img
              src={image}
              alt={"Image " + (index + 1)}
              onClick={() => setSelectedImage(image)}
              className="h-full w-full cursor-pointer rounded-xl object-cover"
            />
          </div>
        ))}
      </div>

      {/* Fullscreen Image */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] flex h-screen w-screen items-center justify-center bg-black/95 p-2"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 z-[10001] flex h-12 w-12 items-center justify-center rounded-full bg-white text-4xl font-bold text-black shadow-lg transition hover:bg-orange-500 hover:text-white"
            aria-label="Close image"
          >
            &times;
          </button>

          {/* Enlarged Image */}
          <img
            src={selectedImage}
            alt="Enlarged image"
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-h-[96vh] max-w-[98vw] rounded-lg object-contain"
          />
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        @keyframes imageMove {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>

    </section>
  );
}
