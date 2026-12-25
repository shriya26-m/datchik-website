import Link from "next/link";
import { notFound } from "next/navigation";

const categories = {
  /* =====================================================
     
  ====================================================== */

  biomedical: {
    name: "Biomedical",
    label: "Healthcare Electronics",
    description:
      "Electronic products designed for practical health, wellness and measurement applications.",

    products: [
      {
        name: "Orthopaedic Heat Belt",
        slug: "orthopaedic-heat-belt",
        image: "/images/products/biomedical/heat-belt.jpeg",
        description:
          "A body massager designed to provide a relaxing massage experience, helping support muscle relaxation and everyday physical comfort.",
      },
      {
        name: "BP Monitor",
        slug: "bp-monitor",
        image: "/images/products/biomedical/bp-monitor.jpeg",
        description:
          "A blood pressure monitoring device designed to measure systolic pressure, diastolic pressure, and pulse rate for convenient health monitoring.",
      },
      {
        name: "Thermometer",
        slug: "thermometer",
        image: "/images/products/biomedical/thermometer.png",
        description:
          "A digital thermometer designed to measure body temperature and provide convenient temperature monitoring for everyday healthcare needs.",
      },
      {
        name: "IR Meter",
        slug: "ir-meter",
        image: "/images/products/biomedical/ir-meter.png",
        description:
          "An infrared measurement device designed to provide convenient, non-contact temperature monitoring using infrared technology.",
      },
      {
        name: "Body Massager",
        slug: "body-massager",
        image: "/images/products/biomedical/body-massager.png",
        description:
          "A body massager designed to provide a relaxing massage experience, helping support muscle relaxation and everyday physical comfort.",
      },
      {
        name: "Therapeutic Support Belt",
        slug: "therapeutic",
        image: "/images/products/biomedical/therapeutic.jpeg",
        description:
          "A therapeutic healthcare product designed to support personal wellness and provide targeted care according to its intended application.",
      },
      {
        name: "Knee Cap",
        slug: "knee-c",
        image: "/images/products/biomedical/knee-c.jpeg",
        description:
          "A knee support product designed to provide comfortable coverage and support around the knee area during everyday activities.",
      },
      {
        name: "Knee Support Sleeves",
        slug: "knee-s",
        image: "/images/products/biomedical/knee-s.jpeg",
        description:
          "A knee support sleeves product developed to provide comfortable knee coverage and support during daily movement and physical activities.",
      },
      {
        name: "Posture Support Belt",
        slug: "posture",
        image: "/images/products/biomedical/posture.jpeg",
        description:
          "A posture support belt product designed to encourage proper upper-body alignment and promote better posture during everyday activities.",
      },
      {
        name: "Pulse Oximeter",
        slug: "pulse",
        image: "/images/products/biomedical/pulse.jpeg",
        description:
          "A pulse monitoring device designed to measure and track pulse rate for convenient and effective health monitoring.",
      },
      {
        name: "Reusable Hot & Cold Pack",
        slug: "hot-cold",
        image: "/images/products/biomedical/hot-cold.jpeg",
        description:
          "A Reusable hot & cold therapy product designed to provide temperature-based comfort and support targeted muscle and joint care.",
      },
    ],
  },

  /* =====================================================
     GAS DETECTION
  ====================================================== */

  "gas-detector": {
    name: "Gas Detection",
    label: "Safety & Monitoring",
    description:
      "LEL gas detection products designed for gas monitoring and safety applications.",

    products: [
      {
        name: "LEL Gas Detector with Display",
        slug: "lel-display",
        image: "/images/products/gas-detector/lel-display.jpeg",
        description:
          "Improve workplace safety with our LEL Gas Detector with Display, designed to detect combustible gas concentrations and provide real-time readings for effective industrial monitoring.",
      },
      {
        name: "LEL Gas Detector without Display",
        slug: "lel-no-display",
        image: "/images/products/gas-detector/lel-no-display.jpg",
        description:
          "Support reliable monitoring with our LEL Gas Detector without Display, designed to detect combustible gas concentrations and integrate with compatible external monitoring systems efficiently.",
      },
    ],
  },

  /* =====================================================
     SMART SOLUTIONS
  ====================================================== */

  "smart-solutions": {
    name: "Datchik Smart Solutions",
    label: "Smart Electronics",
    description:
      "Smart controller solutions developed for connected and automated applications.",

    products: [
      {
        name: "Towel Warmer Controller Kit",
        slug: "towel-warmer-controller",
        image: "/images/products/smart-solutions/towel-warmer-controller.jpeg",
        description:
          "Manage towel warmer operation with our Towel Warmer Controller, designed to provide electronic control for compatible warming equipment in suitable applications.",
      },

      {
        name: "Coffee Dispenser Controller Kit",
        slug: "coffee-dispenser-kit",
        image: "/images/products/smart-solutions/coffeedisp.jpeg",
        description:
          "Support controlled beverage dispensing with our Coffee Dispenser unit, designed for integration into compatible coffee machines and automated beverage equipment.",
      },

      {
        name: "AC Orthopaedic Controller Kit - Single Power LED",
        slug: "ac-orthopaedic-kit",
        image: "/images/products/smart-solutions/ac-single-power-led.jpeg",
        description:
          "Provide a clear power indication with our AC Single Power LED, designed for compatible AC-powered equipment requiring a simple visual operating-status indicator.",
      },

      {
        name: "AC Orthopaedic Controller Kit - 3 Status LEDs",
        slug: "ac-orthopaedic-kit-status",
        image: "/images/products/smart-solutions/ac-3-status-led.jpeg",
        description:
          "Monitor operating indications with our AC 3 Status LED unit, designed to provide visual status indication in compatible AC-powered electronic equipment and control systems.",
      },

      {
        name: "AC Orthopaedic Controller Kit - 3 AC Voltage LEDs",
        slug: "ac-orthopaedic-kit-voltage",
        image: "/images/products/smart-solutions/1led-3ac-volt.jpeg",
        description:
          "Support compact indicator and lighting applications with our 1 LED 3 AC Volt unit, designed for use in compatible low-voltage electronic circuits and assemblies.",
      },

      {
        name: "DC Orthopaedic Controller Kit - 3 DC Level Status LEDs",
        slug: "dc-orthopaedic-kit",
        image:
          "/images/products/smart-solutions/DC Orthopaedic controller kit ( 1 power led + 3 different dc level status led).png",
        description:
          "Support orthopaedic device operation with our DC Orthopaedic Controller Kit, designed for compatible equipment requiring a direct-current electronic control solution.",
      },

      {
        name: "AC Orthopaedic Kit - Single LED PCB",
        slug: "orthopadic-kit",
        image:
          "/images/products/smart-solutions/AC Orthopadic kit( in PCB  single led ).jpeg",
        description:
          "Support orthopaedic equipment with our AC Orthopaedic Kit – Single LED PCB, designed to provide reliable electronic control and visual indication in compatible devices.",
      },

      {
        name: "Body Massager Controller Kit",
        slug: "body-massager-kit",
        image:
          "/images/products/smart-solutions/Body massager controller kit.jpeg",
        description:
          "Enable electronic control functions in compatible body massagers with our Body Massager Controller Kit, designed for integration into suitable personal wellness equipment.",
      },
    ],
  },

  /* =====================================================
     LIGHTING
  ====================================================== */

  lighting: {
    name: "Lighting Solutions",
    label: "Lighting Electronics",
    description:
      "Modern lighting solutions for residential, commercial, industrial and architectural applications.",

    products: [
      {
        name: "Panel Light",
        slug: "panel-light",
        image: "/images/products/lighting/panellight.png",
        description:
          "Brighten interior spaces with our Panel Light, designed to provide an even lighting appearance for suitable offices, homes, and commercial environments.",
      },

      {
        name: "Flood Light",
        slug: "flood-light",
        image: "/images/products/lighting/floodlight.png",
        description:
          "Illuminate wide outdoor and indoor areas with our Floodlight, designed to provide broad light coverage for suitable security, commercial, and facility applications.",
      },

      {
        name: "Streetlight",
        slug: "street-light",
        image: "/images/products/lighting/streetlight.png",
        description:
          "Improve road and outdoor visibility with our Street Light, designed to illuminate suitable streets, pathways, and public or private outdoor areas.",
      },

      {
        name: "LED Bulb",
        slug: "led-bulb",
        image: "/images/products/lighting/LedBulb.png",
        description:
          "Upgrade everyday lighting with our LED Bulb, designed to provide efficient illumination for compatible residential, commercial, and general-purpose lighting applications.",
      },

      {
        name: "AC/DC Inverter",
        slug: "ac-dc-inverter",
        image: "/images/products/lighting/ac-dc.png",
        description:
          "Support versatile power applications with our AC-DC Unit, designed to convert alternating current into direct current for dependable operation across compatible electronic equipment and systems.",
      },

      {
        name: "Slim Led Batten",
        slug: "slim-led-batten",
        image: "/images/products/lighting/slim.png",
        description:
          "Choose streamlined illumination with our Slim Light, designed with a low-profile form for suitable spaces requiring practical and space-conscious lighting solutions.",
      },

      {
        name: "Led Strip Light",
        slug: "led-strip-light",
        image: "/images/products/lighting/strip.png",
        description:
          "Add flexible accent illumination with our Strip Light, designed for decorative and functional lighting in compatible interior and architectural applications.",
      },
      {
        name: "Cob LED Spot Light",
        slug: "Cob-LED-Spot-Light",
        image: "/images/products/lighting/cobled.png",
        description:
          "Enhance focused illumination with our COB LED, designed to deliver concentrated light output for compatible lighting fixtures and modern illumination applications.",
      },

      {
        name: "Led Bay Light",
        slug: "led-bay-light",
        image: "/images/products/lighting/bay.png",
        description:
          "Organize and support lighting installations with our Bay Light, designed to provide practical illumination for suitable indoor spaces and commercial applications.",
      },
      {
        name: "Solar Led Street Light",
        slug: "solar-led-street-light",
        image: "/images/products/lighting/solarlight.png",
        description:
          "Improve road and outdoor visibility with our Street Light, designed to illuminate suitable streets, pathways, and public or private outdoor areas.",
      },
      // Product list
      {
        name: "Concealed-light",
        slug: "concealed-light",
        image: "/images/products/lighting/light.png",
        description:
          "Brighten interior spaces with our Panel Light, designed to provide an even lighting appearance for suitable offices, homes, and commercial environments.",
      },
      
    ],
  },
};

/* =====================================================
   STATIC PARAMS
====================================================== */

export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({
    category,
  }));
}

/* =====================================================
   CATEGORY PAGE
====================================================== */

export default async function CategoryPage({
  params,
}: {
  params: Promise<{
    category: string;
  }>;
}) {
  const { category } = await params;

  const data = categories[category as keyof typeof categories];

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-[#061426]">
      {/* =================================================
          HERO
      ================================================== */}

      <section className="bg-[#0f172a] px-6 pb-2 pt-2 text-white lg:px-12">
        <div className="mx-auto  max-w-7xl">
          <Link
            href="/products"
            className="text-3xl  text-slate-200 transition hover:text-cyan-400"
          >
            ← All Products
          </Link>

          <div className="mt-14 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
              {data.label}
            </p>

            <h1 className="mt-5 text-5xl font-semibold md:text-7xl">
              {data.name}
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
              {data.description}
            </p>
          </div>
        </div>
      </section>

      {/* =================================================
          PRODUCTS
      ================================================== */}

      <section className="px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {/* HEADER */}

          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-600">
                Product Collection
              </p>

              <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                Explore the range.
              </h2>
            </div>

            <span className="hidden text-sm text-slate-400 md:block">
              {data.products.length} Products
            </span>
          </div>

          {/* =================================================
              PRODUCT GRID
          ================================================== */}

          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {data.products.map((product, index) => (
              <Link
                key={`${category}-${product.slug}`}
                href={`/products/${category}/${product.slug}`}
                className="group"
              >
                {/* IMAGE */}

                <div className="relative flex h-[580px] items-center justify-center overflow-hidden   rounded-[28px] bg-sky-700 p-6 sm:h-[420px] lg:h-[450px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="block h-auto w-auto  drop-shadow-[0_15px_25px_rgba(255,165,0,5)] object-contain transition duration-700 group-hover:scale-105"
                  />

                  {/* NUMBER */}

                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* TEXT */}

                <div className="mt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-blue-600">
                        Datchik Electronics
                      </p>

                      <h3 className="mt-2 text-xl font-semibold transition group-hover:text-blue-600">
                        {product.name}
                      </h3>
                    </div>

                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 transition group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                      ↗
                    </span>
                  </div>

                  <p className="mt-3  text-justify text-sm leading-6 text-slate-500">
                    {product.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================
          CTA
      ================================================== */}

      <section className="px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl border-t border-slate-200 pt-16">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-600">
                Need a custom solution?
              </p>

              <h2 className="mt-3 text-3xl font-semibold">
                Let's discuss your requirement.
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit rounded-full bg-[#061426] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
