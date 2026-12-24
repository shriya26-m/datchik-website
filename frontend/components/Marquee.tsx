
"use client";

const images = [
  "/images/marquee/m7.jpeg",
  "/images/marquee/m6.jpeg",
  "/images/marquee/m5.jpeg",
  "/images/marquee/m4.jpeg",
  "/images/marquee/m3.jpeg",
  "/images/marquee/m1.jpeg",
  "/images/marquee/m2.jpeg",
  "/images/marquee/m8.jpeg",
  "/images/marquee/m9.jpeg"
];

export default function Marquee() {
  return (
    <section className="w-full overflow-hidden py-8">

      <div
        className="flex w-max"
        style={{
          animation: "imageMove 20s linear infinite",
        }}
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
            className="w-[380px] h-[430px] shrink-0 px-2"
          >
            <img
              src={image}
              alt={`Image ${index + 1}`}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        ))}
      </div>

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