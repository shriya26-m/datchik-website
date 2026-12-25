
"use client";

import { useState } from "react";
import Marquee from "@/components/Marquee";
import Image from "next/image";
import Link from "next/link";

const processSteps = [
  {
    no: "01",
    title: "Research & Concept",
    desc: "Understanding requirements and developing technical concepts.",
  },
  {
    no: "02",
    title: "Design & Development",
    desc: "Designing electronic circuits, PCBs and embedded solutions.",
  },
  {
    no: "03",
    title: "Prototyping",
    desc: "Transforming designs into functional hardware prototypes.",
  },
  {
    no: "04",
    title: "Testing & Validation",
    desc: "Evaluating hardware performance and improving reliability.",
  },
];

const galleryCards = [
  {
    image: "/images/stem/Tech.jpeg",
    title: "Technical & Engineering Skills",
    desc: [
      "Basic Electronics & Circuit Designing",
      "Robotics & Automation",
      "Coding & Programming",
      "Sensors & Microcontroller Applications",
      "Mechanical Design & Prototyping",
    ],
  },
  {
    image: "/images/stem/Think.jpeg",
    title: "Thinking & Innovation Skills",
    desc: [
      "Critical Thinking & Analytical Skills",
      "Logical Reasoning & Structured Thinking",
      "Problem Identification & Analysis",
      "Creative Thinking & Idea Generation",
      "Innovative Solution Development",
      "Design Thinking & Decision-Making",
    ],
  },
  {
    image: "/images/stem/practical.jpeg",
    title: "Practical & Scientific Skills",
    desc: [
      "Hands-on Experimentation",
      "Scientific Observation & Analysis",
      "Hypothesis Formation & Testing",
      "Data Collection & Interpretation",
      "Testing & Validation",
      "Troubleshooting & Debugging",
    ],
  },
  {
    image: "/images/stem/professional.jpeg",
    title: "Personal & Professional Skills",
    desc: [
      "Teamwork & Collaboration",
      "Effective Communication",
      "Project Presentation Skills",
      "Leadership & Responsibility",
      "Time Management",
      "Confidence & Self-Expression",
    ],
  },
];

export default function StemPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main className="w-full overflow-x-clip bg-white text-[#0b1d32]">

      {/* HERO SECTION */}

      <section className="relative w-full overflow-hidden bg-[#0b1d32]">

        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-[1700px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-12 lg:py-20 xl:gap-16 xl:px-16">

          {/* LEFT CONTENT */}

          <div className="w-full min-w-0">

            <div className="mb-7">

              <p className="text-left text-lg font-bold leading-snug tracking-[1.5px] text-orange-400 sm:text-xl md:text-2xl">
                Empowering Young Minds Through Science,
              </p>

              <p className="mt-1 text-left text-lg font-bold leading-snug tracking-[1.5px] text-orange-400 sm:text-xl md:text-2xl">
                Technology, Engineering & Mathematics
              </p>

            </div>

            <div className="max-w-2xl space-y-6 text-left text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">

              <p>
                At Datchik Electronics Private Limited, we believe that the future
                belongs to young innovators, creators, and problem-solvers.
              </p>

              <p>
                Our STEM Education Program is designed to make learning practical,
                interactive, and innovation-driven. By combining Science,
                Technology, Engineering, and Mathematics, we encourage students to
                explore new concepts, develop critical thinking, build hands-on
                projects, and transform their creative ideas into real-world
                solutions.
              </p>

              <p>
                Through practical learning, robotics, electronics, coding, and
                engineering activities, we aim to nurture curiosity, creativity,
                and problem-solving skills among students.
              </p>

              <p className="font-semibold text-white">
                Explore. Innovate. Build. Solve. Grow.
              </p>

              <p className="font-semibold text-white">
                Let's build the innovators of tomorrow!
              </p>

            </div>

          </div>

          {/* RIGHT IMAGE */}

          <div className="w-full min-w-0">

            <div className="relative w-full overflow-hidden rounded-xl border border-orange-500/30 bg-white/5 shadow-[0_0_40px_rgba(249,115,22,0.15)] sm:rounded-2xl">

              <Image
                src="/images/stem/stem2.png"
                alt="Datchik Electronics STEM Education Program"
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="block h-auto w-full object-contain"
              />

            </div>

          </div>

        </div>

      </section>


      {/* HACKATHON HIGHLIGHTS */}

      <section className="mt-10 w-full overflow-hidden pb-10 sm:mt-14">

        <div className="mx-auto max-w-7xl px-4 pb-8 text-center sm:px-6">

          <h1 className="text-2xl font-bold text-orange-400 sm:text-3xl md:text-4xl lg:text-5xl">
            Student Innovation & Mentorship
          </h1>

          <p className="mx-auto mt-4 max-w-4xl text-sm font-medium leading-7 text-[#0b1d32] sm:text-base md:text-xl">
            Showcasing innovation, student participation, mentorship and
            achievements.
          </p>

        </div>

        <Marquee />

      </section>


      {/* IMAGE GALLERY */}

      <section className="w-full bg-[#f8fafc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        <div className="mx-auto w-full max-w-7xl">

          <div className="mb-10 text-center sm:mb-12">

            <h2 className="text-2xl font-bold text-orange-400 sm:text-3xl md:text-4xl">
              Skills Students Develop Through STEM
            </h2>

          </div>

          {/* GALLERY CARDS */}

          <div className="grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6">

            {galleryCards.map((card, index) => (

              <article
                key={index}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* CARD IMAGE */}

                <button
                  type="button"
                  onClick={() => setSelectedImage(card.image)}
                  aria-label={`View ${card.title} image`}
                  className="relative block h-56 w-full shrink-0 cursor-pointer overflow-hidden bg-gray-100 sm:h-52 lg:h-44 xl:h-52"
                >

                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                </button>

                {/* CARD CONTENT */}

                <div className="flex flex-1 flex-col p-5">

                  <h3 className="text-lg font-bold leading-snug text-[#111827] xl:text-xl">
                    {card.title}
                  </h3>

                  <div className="mt-4 space-y-2.5">

                    {card.desc.map((point, i) => (

                      <p
                        key={i}
                        className="break-words text-sm leading-6 text-[#0b1d32] xl:text-[15px]"
                      >
                        <span className="font-bold">{i + 1}.</span>{" "}
                        {point}
                      </p>

                    ))}

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>


        {/* FULLSCREEN IMAGE PREVIEW */}

        {selectedImage && (

          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >

            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-[110] flex h-11 w-11 items-center justify-center rounded-full bg-white text-3xl font-bold text-black shadow-lg transition hover:bg-orange-500 hover:text-white"
            >
              ×
            </button>

            <div
              className="relative h-[75vh] w-full max-w-6xl sm:h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >

              <Image
                src={selectedImage}
                alt="Full Size Gallery Image"
                fill
                sizes="100vw"
                className="object-contain"
              />

            </div>

          </div>

        )}

      </section>


      {/* ENGINEERING PROCESS */}

      <section className="w-full bg-[#0b1d32] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="mb-4 text-2xl font-bold tracking-[2px] text-orange-400 sm:text-3xl">
              OUR APPROACH
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              From Concept to Prototype
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              A structured approach to engineering and product development.
            </p>

          </div>

          {/* PROCESS CARDS */}

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-7">

            {processSteps.map((step) => (

              <article
                key={step.no}
                className="min-w-0 border-t-2 border-orange-500 bg-white/5 p-6 transition-all duration-300 hover:bg-white/10 sm:p-7"
              >

                <p className="text-4xl font-bold text-orange-500">
                  {step.no}
                </p>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-300">
                  {step.desc}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* CONTACT CTA */}

      <section className="w-full bg-[#f5f7fa] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        <div className="mx-auto w-full max-w-5xl rounded-2xl bg-[#0b1d32] px-5 py-12 text-center shadow-xl sm:px-10 sm:py-14 md:px-16 md:py-16">

          <p className="mb-4 text-sm font-bold tracking-[3px] text-orange-400">
            DATCHIK ELECTRONICS
          </p>

          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-5xl">
            Let's Create Something Innovative Together.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
            From electronic design to embedded engineering and IoT solutions,
            explore new possibilities with us.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-block rounded-md bg-orange-500 px-8 py-3.5 font-bold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg sm:px-9 sm:py-4"
          >
            Get In Touch →
          </Link>

        </div>

      </section>

    </main>
  );
}
