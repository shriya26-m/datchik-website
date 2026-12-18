import Image from "next/image";
import Link from "next/link";

// EVENTS DATA
const events = [
  {
    id: 1,
    title: "Technology Exhibition",
    image: "/images/event/im2.jpeg",
    description:
      "Showcasing our latest electronic products and innovative solutions.",
    link: "/event/technology-exhibition",
  },
  {
    id: 2,
    title: "B2B Buyer Seller Meet",
    image: "/images/event/im4.jpeg",
    description:
      "Connecting with industry professionals and business partners.",
    link: "/event/b2b-buyer-seller-meet",
  },
  {
    id: 3,
    title: "Company Activities",
    image: "/images/event/im9.jpeg",
    description: "Highlights from our company activities and achievements.",
    link: "/event/company-activities",
  },
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-950 via-slate-950 to-slate-900 opacity-95" />

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
            Datchik Electronics
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">Events & Media</h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Discover our events, technology exhibitions, company activities and
            media coverage.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#events"
              className="rounded-lg bg-sky-500 px-7 py-3 font-semibold text-white transition hover:bg-sky-600"
            >
              Explore Events
            </a>

            <a
              href="#media"
              className="rounded-lg border border-white/30 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              Media Coverage
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-2xl font-semibold uppercase tracking-widest text-sky-600">
              Our Journey
            </p>

            <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              Innovation, Engineering & Recognition
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-700">
              At Datchik Electronics, we design and build electronic products,
              from embedded firmware and PCB design to IoT devices and full
              product development.
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-700">
              Based in Noida, we turn ideas into working products. Explore our
              milestones, technology work and highlights below.
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-700">
              From showcasing our products at trade exhibitions and B2B
              buyer-seller meets to being featured on national media, this page
              captures the milestones, technology work and moments that mark our
              journey.
            </p>
          </div>

          {/* MAIN IMAGE */}
          <div className="relative h-[40rem] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src="/images/event/im8.jpeg"
              alt="Datchik Electronics activities"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* EVENTS SECTION */}
      <section id="events" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Events & Activities
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Explore our exhibitions, business meetings, technology events and
              company activities.
            </p>
          </div>

          {/* EVENT CARDS */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-sky-600">
                    {event.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {event.description}
                  </p>

                  <Link
                    href={event.link}
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-sky-600 transition hover:gap-3"
                  >
                    View Details <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA COVERAGE */}
      <section id="media" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Media Coverage
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Datchik Electronics featured on national media.
            </p>
          </div>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="bg-slate-950 px-6 py-5 text-white">
              <p className="text-2xl font-semibold uppercase tracking-widest text-sky-400">
                Media Recognition
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Datchik Electronics Pvt Ltd on TV9 Bharatvarsh
              </h3>
            </div>

            <div className="p-8">
              <p className="text-lg leading-8 text-slate-600">
                The TV9 Bharatvarsh media team visited Datchik Electronics Pvt
                Ltd and featured our company. Explore our media recognition and
                company journey.
              </p>

              <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center">
                <p className="text-xl font-bold text-slate-900">
                  Featured on TV9 Bharatvarsh
                </p>

                <p className="mt-2 text-lg text-slate-500">
                  Media Feature – Datchik Electronics Pvt Ltd Company
                </p>
              </div>

              {/* VIDEO SECTION */}
              <div className="mt-6">
                <video
                  className="aspect-video w-full rounded-xl object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src="/videos/my_video1.mp4" type="video/mp4" />
                  Your browser does not support video.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-sky-600 py-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let&apos;s Build Something Innovative
          </h2>

          <p className="mt-5 leading-8 text-sky-100">
            Connect with Datchik Electronics to explore our engineering
            solutions and technology services.
          </p>

          <Link
            href="/contact"
            className="mt-8 mr-4 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-sky-700 transition hover:bg-slate-100"
          >
            Contact Us
          </Link>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-sky-700 transition hover:bg-slate-100"
          >
            Products
          </Link>
        </div>
      </section>
    </main>
  );
}
