"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CompanyStory() {
  return (
    <section className="relative overflow-hidden bg-white py-28 lg:py-36">
      {/* Decorative background */}
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-50 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-blue-600" />

            <span className="text-sm font-semibold uppercase tracking-[4px] text-blue-600">
              Our Story
            </span>
          </div>

          <h2 className="mt-6 max-w-4xl text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Technology with a
            <span className="text-blue-600"> purpose.</span>
          </h2>
        </motion.div>

        {/* Main content */}
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            {/* Image container */}
            <div className="relative  w-full  overflow-hidden rounded-[36px] bg-slate-50">
              <Image
                src="/images/about/image.png"
                alt="Datchik Electronics"
                width={1536}
                height={2524}
                priority
                className=" h-[500px] w-full object-contain transition duration-700 hover:scale-[1.02]"
              />
            {/* Bottom overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
            </div>
            {/* Large number */}
            <div className="absolute -bottom-10 -right-6 hidden lg:block">
            </div>


            <div className="space-y-3 mt-24">
  <h2 className="text-3xl  font-bold text-blue-900 ">
    Featured Media Coverage
  </h2>

  <div className="space-y-2">
    <p className="text-xl leading-8  font-bold text-black-600">
      Datchik Electronics Nationally Featured on TV9 Bharatvarsh
    </p>
    <p className="font-semibold  text-black-600">
      Watch the coverage to learn more about Datchik Electronics and our work.
    </p>
  </div>
  <a
  href="https://www.linkedin.com/company/datchik-electronics/posts/?feedView=all"
  target="_blank"
  rel="noopener noreferrer"
  className="text-[#0A66C2] hover:text-[#004182]"
>
  VISIT ON LINKEDIN WEBSITE
</a>

  {/* VIDEO SECTION */}
  <div className="w-full mt-7 max-w-3xl">
    <video
      className="w-full aspect-video rounded-xl object-cover"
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
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-auto"
            
          >
            <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600">
              Datchik Electronics Private Limited
            </p>

            <h3 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Building electronics that solve
              <span className="text-blue-600"> real-world problems.</span>
            </h3>

            <div className="mt-8 space-y-6 text-lg leading-8 text-slate-600">
              <p>
                Datchik Electronics is focused on creating innovative
                electronic products and engineering solutions that combine
                practical design, modern technology and reliable performance.
              </p>

              <p>
                Our work spans across lighting solutions, embedded engineering,
                PCB development, healthcare electronics and smart IoT systems.
              </p>

              <p>
                From an initial idea to a working product, we aim to bring
                together engineering expertise, quality manufacturing and
                thoughtful design.
              </p>
            </div>

            {/* Expertise line */}
            <div className="mb-30 border-t border-slate-200 pt-8">
              <p className="mb-10 text-sm font-semibold uppercase tracking-[3px] text-slate-400">
                Our Expertise
              </p>

              <div className="flex flex-wrap gap-x-8  gap-y-4">
                {[
                  "Lighting",
                  "Embedded Systems",
                  "PCB Engineering",
                  "IoT",
                  "Healthcare Electronics",
                ].map((item) => (
                  <div
                    key={item}
                    className="group flex items-center gap-2 text-slate-800"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600 transition group-hover:scale-150" />

                    <span className="transition group-hover:text-blue-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

        {/* message */}
    <div className="mt-60 space-y-6 text-lg leading-8 text-slate-600">
    <p>
      We are pleased to share a media feature of Datchik Electronics Private Limited on TV9 Bharatvarsh.
    </p>

    <p>
      The coverage offers an opportunity to showcase our work, engineering capabilities and commitment to developing innovative electronic solutions across Embedded Systems, Smart IoT, Healthcare Electronics and Lighting Solutions.
    </p>

    <p>
      At Datchik Electronics, we continue to focus on technology-driven development, practical innovation and delivering reliable solutions for evolving industry requirements.
    </p>
    </div>
          {/* message */}

            {/* Link */}
            <motion.a
              href="/contact"
              whileHover={{ x: 5 }}
              className="mt-10 inline-flex items-center gap-3 font-semibold text-blue-600"
            >
              Talk to our team
              <ArrowUpRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );

}
