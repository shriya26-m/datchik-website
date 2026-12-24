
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

export default function StemPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-[#0b1d32]">

      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#0b1d32]">

        {/* Background Effect */}
        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-[1800px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-10 md:px-8 md:py-14 lg:gap-12 lg:px-10">

          {/* LEFT CONTENT */}
          <div className="w-full min-w-0">

            <p className="mb-5 text-left text-lg font-bold tracking-[3px] text-orange-400 sm:text-xl sm:tracking-[4px]">
              Empowering Young Minds Through Science,
            </p>

            <p className="mb-5 text-left text-lg font-bold tracking-[3px] text-orange-400 sm:text-xl sm:tracking-[4px]">
              Technology, Engineering & Mathematics
            </p>

            <p className="mt-7 mb-1 max-w-xl text-justify text-base font-bold leading-8 text-gray-300 md:text-lg">
              At Datchik Electronics Private Limited, we believe that the future
              belongs to young innovators, creators, and problem-solvers.
            </p>

            <p className="mt-7 mb-1 max-w-xl text-justify text-base font-bold leading-8 text-gray-300 md:text-lg">
              Our STEM Education Program is designed to make learning practical,
              interactive, and innovation-driven. By combining Science,
              Technology, Engineering, and Mathematics, we encourage students to
              explore new concepts, develop critical thinking, build hands-on
              projects, and transform their creative ideas into real-world
              solutions.
            </p>

            <p className="mt-7 mb-1 max-w-xl text-justify text-base font-bold leading-8 text-gray-300 md:text-lg">
              Through practical learning, robotics, electronics, coding, and
              engineering activities, we aim to nurture curiosity, creativity,
              and problem-solving skills among students.
            </p>

            <p className="mt-7 mb-1 max-w-xl text-justify text-base font-bold leading-8 text-gray-300 md:text-lg">
              Explore. Innovate. Build. Solve. Grow.
            </p>

            <p className="mt-7 mb-1 max-w-xl text-justify text-base font-bold leading-8 text-gray-300 md:text-lg">
              Let's build the innovators of tomorrow!
            </p>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full min-w-0">

            <div className="relative w-full overflow-hidden rounded-2xl border border-orange-500/30 shadow-[0_0_45px_rgba(249,115,22,0.25)]">

              <Image
                src="/images/stem/s12.jpeg"
                alt="Datchik Electronics STEM Education Program"
                width={1600}
                height={900}
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 55vw"
                className="block h-auto w-full object-contain"
              />

            </div>

          </div>

        </div>
      </section>

      {/* HACKATHON HIGHLIGHTS */}
      <section className="mt-10 pb-10">

        <div className="pb-8 text-center">

          <h1 className="text-4xl font-semibold text-[#0b1d32] md:text-5xl">
            Student Innovation & Mentorship
          </h1>

          <p className="mt-4 text-base font-bold text-orange-400 md:text-2xl">
            Showcasing innovation, student participation, mentorship and
            achievements.
          </p>

        </div>

        <Marquee />

      </section>

      {/* ENGINEERING PROCESS */}
      <section className="bg-[#0b1d32] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="mb-4 text-sm font-bold tracking-[3px] text-orange-400">
              OUR APPROACH
            </p>

            <h2 className="text-3xl font-bold text-white md:text-4xl">
              From Concept to Prototype
            </h2>

            <p className="mt-5 text-gray-300">
              A structured approach to engineering and product development.
            </p>

          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {processSteps.map((step) => (
              <div
                key={step.no}
                className="border-t-2 border-orange-500 bg-white/5 p-7 transition hover:bg-white/10"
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

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#f5f7fa] px-6 py-20">

        <div className="mx-auto max-w-5xl rounded-2xl bg-[#0b1d32] px-7 py-16 text-center shadow-xl md:px-16">

          <p className="mb-4 text-sm font-bold tracking-[3px] text-orange-400">
            DATCHIK ELECTRONICS
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl">
            Let&apos;s Create Something Innovative Together.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
            From electronic design to embedded engineering and IoT solutions,
            explore new possibilities with us.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-block rounded-md bg-orange-500 px-9 py-4 font-bold text-white transition hover:bg-orange-600"
          >
            Get In Touch →
          </Link>

        </div>

      </section>

    </main>
  );
}
