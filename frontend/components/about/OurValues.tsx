"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lightbulb,
  ShieldCheck,
  Users,
  Cpu,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

const values = [
  {
    number: "01",
    title: "Innovation",
    shortDescription:
      "We continuously explore better ideas, technologies and engineering approaches.",
    description:
      "Innovation is at the heart of Datchik Electronics. We continuously explore better ideas, technologies and engineering approaches to develop practical and reliable solutions. Our focus is on understanding real-world requirements and transforming them into products that deliver meaningful value.",
    icon: Lightbulb,
    image: "/images/about/innovation.png",
  },
  {
    number: "02",
    title: "Quality",
    shortDescription:
      "Reliable products are built through attention to detail and consistent engineering.",
    description:
      "Quality is built into every stage of our work. From component selection and design to testing and final production, we focus on reliability, consistency and attention to detail. Our goal is to create products that customers can depend on in real-world applications.",
    icon: ShieldCheck,
    image: "/images/about/quality.png",
  },
  {
    number: "03",
    title: "Collaboration",
    shortDescription:
      "Great products come from teamwork, communication and shared expertise.",
    description:
      "We believe great products are created when people work together. Collaboration allows us to combine engineering knowledge, practical experience and customer requirements. Through teamwork and communication, we continuously improve our solutions and working processes.",
    icon: Users,
    image: "/images/about/collaboration.png",
  },
  {
    number: "04",
    title: "Technology",
    shortDescription:
      "We use technology to solve practical problems and build smarter solutions.",
    description:
      "Technology enables us to turn ideas into practical solutions. From embedded systems and electronic controllers to smart lighting and IoT-based applications, we use modern technologies to solve real-world problems and create efficient, scalable and intelligent products.",
    icon: Cpu,
    image: "/images/about/technology.png",
  },
];

export default function OurValues() {
  const [activeValue, setActiveValue] = useState(0);

  const selectedValue = values[activeValue];
  const SelectedIcon = selectedValue.icon;

  return (
    <section className="relative overflow-hidden bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-blue-600" />

            <span className="text-sm font-semibold uppercase tracking-[4px] text-blue-600">
              What Drives Us
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Principles behind
            <span className="text-blue-600"> every solution.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            Our principles guide the way we design, engineer and deliver
            solutions for our customers.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          {/* Principles List */}
          <div className="border-t border-slate-200">
            {values.map((value, index) => {
              const Icon = value.icon;
              const isActive = activeValue === index;

              return (
                <motion.button
                  key={value.number}
                  type="button"
                  onClick={() => setActiveValue(index)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className={`group flex w-full items-center gap-5 border-b border-slate-200 py-7 text-left transition-all duration-300 ${
                    isActive
                      ? "border-l-4 border-l-blue-600 bg-blue-50/60 px-5"
                      : "px-1 hover:bg-slate-50 hover:px-5"
                  }`}
                >
                  {/* Number */}
                  <span
                    className={`text-3xl font-black transition-colors duration-300 ${
                      isActive
                        ? "text-blue-100"
                        : "text-slate-100 group-hover:text-blue-100"
                    }`}
                  >
                    {value.number}
                  </span>

                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 text-slate-500 group-hover:border-blue-600 group-hover:text-blue-600"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  {/* Title */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`text-xl font-bold transition-colors duration-300 ${
                        isActive
                          ? "text-blue-600"
                          : "text-slate-900 group-hover:text-blue-600"
                      }`}
                    >
                      {value.title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">
                      {value.shortDescription}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowRight
                    size={20}
                    className={`shrink-0 transition-all duration-300 ${
                      isActive
                        ? "translate-x-1 text-blue-600"
                        : "text-slate-300 group-hover:translate-x-1 group-hover:text-blue-600"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Selected Principle Details */}
          <div className="relative min-h-[520px] overflow-hidden rounded-[28px] bg-slate-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedValue.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                {/* Image */}
                <div className="relative h-64 w-full overflow-hidden bg-slate-200 md:h-110">
                  <Image
                    src={selectedValue.image}
                    alt={selectedValue.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className=" object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Number */}
                  <div className="absolute bottom-6 left-6">
                    <span className="text-7xl font-black text-white/30">
                      {selectedValue.number}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-8 md:p-10">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
                      <SelectedIcon size={22} />
                    </div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[3px] text-blue-600">
                        Our Principle
                      </span>

                      <h3 className="text-3xl font-bold text-slate-900">
                        {selectedValue.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-7 text-base leading-8 text-slate-600">
                    {selectedValue.description}
                  </p>

                  {/* Active Indicator */}
                  <div className="mt-8 flex items-center gap-2">
                    {values.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        aria-label={`View ${values[index].title}`}
                        onClick={() => setActiveValue(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeValue === index
                            ? "w-10 bg-blue-600"
                            : "w-3 bg-slate-300 hover:bg-blue-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

