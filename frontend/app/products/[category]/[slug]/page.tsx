import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const products = {
  /* =====================================================
     BIOMEDICAL
  ====================================================== */

  "biomedical/orthopaedic-heat-belt": {

    number: "01",
    name: "Orthopaedic Heat Belt",
    category: "Biomedical",
    label: "Healthcare Electronics",
    image: "/images/products/biomedical/heat-belt.jpeg",
    description:
      "A practical electronic heating solution designed for orthopaedic and wellness applications.",
    applications: [
      "Personal wellness",
      "Heat therapy applications",
      "Orthopaedic support",
      "Home use",
    ],
  },

  "biomedical/bp-monitor": {
    number: "02",
    name: "BP Monitor",
    category: "Biomedical",
    label: "Healthcare Electronics",
    image: "/images/products/biomedical/bp-monitor.jpeg",
    description:
      "An electronic blood pressure monitoring solution designed for convenient measurement applications.",
    applications: [
      "Health monitoring",
      "Home use",
      "Personal measurement",
      "Healthcare applications",
    ],
  },

  "biomedical/thermometer": {
    number: "03",
    name: "Thermometer",
    category: "Biomedical",
    label: "Healthcare Electronics",
    image: "/images/products/biomedical/thermometer.jpeg",
    description:
      "A compact electronic temperature measurement solution for everyday applications.",
    applications: [
      "Temperature measurement",
      "Home use",
      "Healthcare applications",
      "Personal monitoring",
    ],
  },

  "biomedical/ir-meter": {
    number: "04",
    name: "IR Meter",
    category: "Biomedical",
    label: "Healthcare Electronics",
    image: "/images/products/biomedical/ir-meter.jpeg",
    description:
      "An infrared-based electronic measurement solution designed for practical monitoring applications.",
    applications: [
      "Infrared measurement",
      "Monitoring applications",
      "Healthcare electronics",
      "Electronic measurement",
    ],
  },

  "biomedical/body-massager": {
    number: "05",
    name: "Body Massager",
    category: "Biomedical",
    label: "Wellness Electronics",
    image: "/images/products/biomedical/body-massager.jpeg",
    description:
      "An electronic wellness product designed for practical massage and comfort applications.",
    applications: [
      "Personal wellness",
      "Massage applications",
      "Home use",
      "Comfort applications",
    ],
  },
 
"biomedical/therapeutic": {
  number: "06",
  name: "Therapeutic Support Belt",
  category: "Biomedical",
  label: "Wellness Electronics",
  image: "/images/products/biomedical/therapeutic.jpeg",
  description:
    "Experience enhanced comfort and everyday support with the Therapeutic Support Belt. Designed to provide soothing warmth and targeted support, it offers a convenient wellness solution for daily relaxation, comfort, and personal care.",
  applications: [
    "Everyday body comfort and support",
    "Soothing warmth for relaxation",
    "Targeted support for the waist and back",
    "Personal wellness and self-care",
    "Home-based comfort applications",
    "Daily relaxation routines",
    "Convenient personal care",
  ],
},

"biomedical/knee-c": {
  number: "07",
  name: "Knee Cap",
  category: "Biomedical",
  label: "Wellness Electronics",
  image: "/images/products/biomedical/knee-c.jpeg",
  description:
  "Experience enhanced comfort, protection, and flexibility with our Advanced Knee Cap. Specially designed to provide effective knee support and balanced compression, it helps improve joint stability while allowing natural movement. Its soft, stretchable, and ergonomic design ensures a secure and comfortable fit during daily activities, exercise, sports, and physical movement. Combining durability with everyday comfort, it is an ideal choice for maintaining an active and confident lifestyle.",
  applications: [
  "Knee joint support and stability",
  "Sports and fitness activities",
  "Walking, running, and exercise",
  "Everyday mobility and physical activities",
  "Mild knee strain and compression support",
  "Post-workout comfort and recovery",
  "Support during prolonged standing and movement",
],
},

"biomedical/knee-s": {
  number: "08",
  name: "Knee Support Sleeves",
  category: "Biomedical",
  label: "Wellness Electronics",
  image: "/images/products/biomedical/knee-s.jpeg",
  description:
  "Experience enhanced comfort, stability, and flexibility with our Knee Support Sleeves. Designed to provide gentle compression and reliable knee support, they help support joint movement during daily activities, sports, and workouts. Their lightweight, stretchable, and ergonomic design ensures a snug fit while allowing natural movement. Ideal for active lifestyles, they combine comfort, flexibility, and dependable support for everyday use.",
  applications: [
  "Everyday knee comfort and support",
  "Knee joint stability and flexibility",
  "Sports and fitness activities",
  "Walking, running, and workouts",
  "Gentle compression during physical activities",
  "Support during prolonged standing",
  "Daily mobility and active lifestyle",
],
},

"biomedical/posture": {
  number: "09",
  name: "Posture Support Belt",
  category: "Biomedical",
  label: "Wellness Electronics",
  image: "/images/products/biomedical/posture.jpeg",
  description:
  "Improve your posture and experience enhanced back support with our Posture Support Belt. Designed to encourage proper spinal alignment and provide comfortable support to the upper back and shoulders, it helps reduce postural strain during everyday activities. Its lightweight, adjustable, and ergonomic design ensures a secure fit while allowing comfortable movement. Ideal for daily use, office work, and prolonged sitting, it combines comfort, flexibility, and support for better posture and confidence.",
applications: [
  "Daily posture correction and support",
  "Upper back and shoulder support",
  "Spinal alignment assistance",
  "Support during prolonged sitting",
  "Office and desk work activities",
  "Comfort during everyday activities",
  "Posture support during daily routines",
],
},

"biomedical/pulse": {
  number: "10",
  name: "Pulse Oximeter",
  category: "Biomedical",
  label: "Wellness Electronics",
  image: "/images/products/biomedical/pulse.jpeg",
  description:
  "Monitor your blood oxygen levels and pulse rate with our Digital Pulse Oximeter, designed for quick, convenient, and non-invasive health monitoring. Using advanced sensor technology, it provides SpO₂ and pulse rate readings within seconds through a clear digital display. Its compact, lightweight, and user-friendly design makes it suitable for home healthcare, clinical environments, and everyday wellness monitoring. Combining accuracy, convenience, and portability, it offers a simple way to keep track of essential health readings.",
 applications: [
  "Blood oxygen saturation (SpO₂) monitoring",
  "Heart rate and pulse rate measurement",
  "Routine home health monitoring",
  "Patient monitoring in healthcare facilities",
  "Personal wellness and fitness monitoring",
  "Quick and non-invasive health assessments",
  "Portable health monitoring during daily activities",
],
},

"biomedical/hot-cold": {
  number: "11",
  name: "Reusable Hot & Cold Pack",
  category: "Biomedical",
  label: "Wellness Electronics",
  image: "/images/products/biomedical/hot-cold.jpeg",
  description:
  "Experience convenient comfort and soothing relief with our Reusable Hot & Cold Pack, designed to provide both heat and cold therapy for everyday care. Its versatile design helps soothe tired muscles, ease minor swelling, and provide targeted comfort to different areas of the body. Easy to use, flexible, and reusable, it offers a practical solution for home care, post-workout recovery, and daily wellness routines. Combining convenience, durability, and comfort, it is an ideal addition to your personal care essentials.",
  applications: [
  "Hot and cold therapy for everyday care",
  "Soothing comfort for tired muscles",
  "Cold therapy for minor swelling",
  "Post-workout muscle recovery",
  "Targeted comfort for different body areas",
  "Home-based personal care and wellness",
  "Reusable therapy for daily comfort",
],
},

  /* =====================================================
     BODY MASSAGE — OLD ROUTE SUPPORT
  ====================================================== */

  "body-massage/body-massager": {
    number: "05",
    name: "Body Massager",
    category: "Biomedical",
    label: "Wellness Electronics",
    image: "/images/products/biomedical/body-massager.jpeg",
    description:
      "An electronic wellness product designed for practical massage and comfort applications.",
    applications: [
      "Personal wellness",
      "Massage applications",
      "Home use",
      "Comfort applications",
    ],
  },

  /* =====================================================
     GAS DETECTION
  ====================================================== */

  "gas-detector/lel-display": {
    number: "01",
    name: "LEL Gas Detector with Display Kit",
    category: "Gas Detection",
    label: "Safety & Monitoring",
    image: "/images/products/gas-detector/lel-display.jpeg",
    description:
      "An LEL gas detection solution with display functionality for gas monitoring applications.",
    applications: [
      "Gas monitoring",
      "Industrial environments",
      "Safety monitoring",
      "LEL detection",
    ],
  },

  "gas-detector/lel-no-display": {
    number: "02",
    name: "LEL Gas Detector without Display Kit",
    category: "Gas Detection",
    label: "Safety & Monitoring",
    image: "/images/products/gas-detector/lel-no-display.jpg",
    description:
      "A compact LEL gas detection solution designed for practical gas monitoring applications.",
    applications: [
      "Gas monitoring",
      "Industrial applications",
      "Safety systems",
      "LEL detection",
    ],
  },

  /* =====================================================
     SMART SOLUTIONS
  ====================================================== */

  "smart-solutions/towel-warmer-controller": {
    number: "01",
    name: "Towel Warmer Controller Kit",
    category: "Smart Solutions",
    label: "Smart Electronics",
    image:
      "/images/products/smart-solutions/towel-warmer-controller.jpeg",
    description:
      "A smart controller solution developed for towel warmer and connected electronic applications.",
    applications: [
      "Towel warmer systems",
      "Smart appliances",
      "Electronic control",
      "Connected applications",
    ],
  },

  "smart-solutions/coffee-dispenser-kit": {
    number: "02",
    name: "Coffee Dispenser Controller Kit",
    category: "Smart Solutions",
    label: "Smart Electronics",
    image: "/images/products/smart-solutions/coffeedisp.jpeg",
    description:
      "A controller kit designed for coffee dispensing applications, providing reliable electronic control for automated coffee dispensing systems.",
    applications: [
      "Coffee dispensing systems",
      "Smart appliances",
      "Electronic control",
      "Automated dispensing applications",
    ],
  },

  /* =====================================================
     CONTROLLER KITS
  ====================================================== */

  "smart-solutions/ac-orthopaedic-kit": {
    number: "03",
    name: "AC Orthopaedic Controller Kit - Single Power LED",
    category: "Smart Solutions",
    label: "Controller Kits",
    image:
      "/images/products/smart-solutions/ac-single-power-led.jpeg",
    description:
      "An AC orthopaedic controller kit designed for electronic control applications with single power LED indication.",
    applications: [
      "Orthopaedic equipment",
      "Electronic control systems",
      "Wellness equipment",
      "AC-powered applications",
    ],
  },

  "smart-solutions/ac-orthopaedic-kit-status": {
    number: "04",
    name: "AC Orthopaedic Controller Kit - 3 Status LEDs",
    category: "Smart Solutions",
    label: "Controller Kits",
    image:
      "/images/products/smart-solutions/ac-3-status-led.jpeg",
    description:
      "An AC orthopaedic controller kit featuring three status LED indicators for clear operating-state indication.",
    applications: [
      "Orthopaedic equipment",
      "Status indication",
      "Electronic control systems",
      "Wellness equipment",
    ],
  },

  "smart-solutions/ac-orthopaedic-kit-voltage": {
    number: "05",
    name: "AC Orthopaedic Controller Kit - 3 AC Voltage LEDs",
    category: "Smart Solutions",
    label: "Controller Kits",
    image:
      "/images/products/smart-solutions/1led-3ac-volt.jpeg",
    description:
      "An AC orthopaedic controller kit with three AC voltage LED indicators designed for voltage status indication.",
    applications: [
      "Orthopaedic equipment",
      "AC voltage indication",
      "Electronic control",
      "Wellness equipment",
    ],
  },

  "smart-solutions/dc-orthopaedic-kit": {
    number: "06",
    name: "DC Orthopaedic Controller Kit - 3 DC Level Status LEDs",
    category: "Smart Solutions",
    label: "Controller Kits",
    image:
      "/images/products/smart-solutions/DC Orthopaedic controller kit ( 1 power led + 3 different dc level status led).png",
    description:
      "A DC orthopaedic controller kit featuring three DC level status LED indicators for electronic control applications.",
    applications: [
      "Orthopaedic equipment",
      "DC-powered applications",
      "Level status indication",
      "Electronic control systems",
    ],
  },

  "smart-solutions/orthopadic-kit": {
    number: "07",
    name: "AC Orthopaedic Kit - Single LED PCB",
    category: "Smart Solutions",
    label: "Controller Kits",
    image:
      "/images/products/smart-solutions/AC Orthopadic kit( in PCB  single led ).jpeg",
    description:
      "An AC orthopaedic controller solution featuring a single LED PCB for indication and electronic control applications.",
    applications: [
      "Orthopaedic equipment",
      "Electronic control",
      "LED indication",
      "Wellness equipment",
    ],
  },

  "smart-solutions/body-massager-kit": {
    number: "08",
    name: "Body Massager Controller Kit",
    category: "Smart Solutions",
    label: "Controller Kits",
    image:
      "/images/products/smart-solutions/Body massager controller kit.jpeg",
    description:
      "An electronic controller kit designed for body massager applications and wellness equipment.",
    applications: [
      "Body massager systems",
      "Wellness equipment",
      "Electronic control",
      "Personal wellness applications",
    ],
  },

  /* =====================================================
     LIGHTING
  ====================================================== */

  "lighting/panel-light": {
    number: "01",
    name: "Panel Light",
    category: "Lighting",
    label: "Indoor Lighting",

    // FIXED
    image: "/images/products/lighting/panellight.png",

    description:
      "Modern lighting designed for clean, efficient and practical indoor illumination.",
    applications: [
      "Homes",
      "Offices",
      "Commercial spaces",
      "Interior environments",
    ],
  },

  "lighting/flood-light": {
    number: "02",
    name: "Floodlight",
    category: "Lighting",
    label: "Outdoor Lighting",

    // CORRECT
    image: "/images/products/lighting/floodlight.png",

    description:
      "High-output lighting designed for outdoor and large-area illumination.",
    applications: [
      "Outdoor areas",
      "Industrial spaces",
      "Buildings",
      "Large-area lighting",
    ],
  },

  "lighting/street-light": {
    number: "03",
    name: "Streetlight",
    category: "Lighting",
    label: "Infrastructure Lighting",

    // FIXED
    image: "/images/products/lighting/streetlight.png",

    description:
      "Reliable lighting designed for roads, pathways and outdoor infrastructure.",
    applications: [
      "Roads",
      "Pathways",
      "Public spaces",
      "Outdoor infrastructure",
    ],
  },

  "lighting/led-bulb": {
    number: "04",
    name: "LED Bulb",
    category: "Lighting",
    label: "General Lighting",

    // FIXED
    image: "/images/products/lighting/LEDBULB.png",

    description:
      "Energy-efficient LED lighting solutions available from 0W to 15W.",
    applications: [
      "Residential lighting",
      "Commercial spaces",
      "Indoor illumination",
      "Everyday lighting",
    ],
  },

  "lighting/ac-dc-inverter": {
    number: "05",
    name: "AC/DC Inverter",
    category: "Lighting",
    label: "Power Electronics",

    // FIXED
    image: "/images/products/lighting/ac-dc.png",

    description:
      "A power conversion solution designed for lighting and electronic applications.",
    applications: [
      "Lighting systems",
      "Electronic applications",
      "Power conversion",
      "Control systems",
    ],
  },

  "lighting/concealed-light": {
    number: "06",
    name: "Concealed Light",
    category: "Lighting",
    label: "Architectural Lighting",

    // FIXED
    image: "/images/products/lighting/concealedlight.png",

    description:
      "Minimal architectural lighting designed for modern interior applications.",
    applications: [
      "Modern interiors",
      "Architectural spaces",
      "Ceiling applications",
      "Interior lighting",
    ],
  },

  "lighting/slim-led-batten": {
  number: "07",
  name: "Slim Led Batten",
  category: "Lighting",
  label: "Slim Design | Energy Efficient | Long Life | Low Power Consumption | Uniform Lighting",
  image: "/images/products/lighting/slim.png",
  description:
    "Energy-efficient Slim LED Batten offering bright, uniform illumination with a sleek design for homes and offices.",
  applications: [
    "Homes & Residential Spaces",
    "Offices & Workstations",
    "Commercial Buildings",
    "Shops & Showrooms",
    "Hospitals & Clinics",
    "Schools & Educational Institutions",
    "Corridors & Hallways",
  ],
},
 "lighting/cob-led-spot-light": {
  number: "08",
  name: "Cob-Led-Spot-Light",
  category: "Lighting",
  label: "High Brightness | Energy Efficient | Focused Lighting | Long Life | Low Power Consumption | Compact Design",
  image: "/images/products/lighting/cobled.png",
  description:"COB LED Spot Light delivers focused, bright illumination with high efficiency and a modern design.",
  applications: [
    "Homes & Residential Spaces",
    "Hotels & Restaurants",
    "Retail Stores & Showrooms",
    "Offices & Commercial Spaces",
    "Interior Decoration",
    "Interior Decoration",
    "Corridors & Hallways",
  ],
},
"lighting/led-strip-light": {
  number: "09",
  name: "Led Strip Light",
  category: "Lighting",
  label: "Flexible Design | Energy Efficient | Low Power Consumption | Long Life | Easy Installation | Decorative Lighting",
  image: "/images/products/lighting/strip.png",
  description:"Flexible LED Strip Light providing bright, energy-efficient illumination for decorative and accent lighting.",
  applications: [
  "Homes & Residential Spaces",
  "Hotels & Restaurants",
  "Retail Stores & Showrooms",
  "Offices & Commercial Spaces",
  "Ceiling & Cove Lighting",
  "Decorative & Accent Lighting",
  "Architectural Lighting",
],
},
"lighting/solar-led-street-light": {
  number: "10",
  name: "Solar Led Street Light",
  category: "Lighting",
  label: "Solar Powered | Energy Efficient | Eco-Friendly | Weather Resistant | Long Life | Low Maintenance | Outdoor Lighting",
  image: "/images/products/lighting/solarlight.png",
  description:"Solar LED Street Light provides bright, energy-efficient outdoor illumination using solar power.",
 applications: [
  "Roads & Highways",
  "Streets & Residential Areas",
  "Parking Lots",
  "Gardens & Parks",
  "Industrial Areas",
  "Rural & Remote Locations",
  "Public Spaces",
],
},
"lighting/led-bay-light": {
  number: "11",
  name: "Led Bay Light",
  category: "Lighting",
  label: "High Brightness | Energy Efficient | Long Life | Low Maintenance | Wide Beam Angle | Industrial Lighting",
  image: "/images/products/lighting/bay.png",
  description:"High-performance LED Bay Light delivering powerful, energy-efficient illumination for large indoor spaces.",
 applications: [
  "Warehouses & Storage Facilities",
  "Factories & Industrial Units",
  "Manufacturing Plants",
  "Shopping Malls",
  "Commercial Buildings",
  "Workshops & Garages",
  "Sports Facilities",
],
},

};

/* =====================================================
   STATIC PARAMS
====================================================== */

export function generateStaticParams() {
  return Object.keys(products).map((key) => {
    const [category, slug] = key.split("/");

    return {
      category,
      slug,
    };
  });
}

/* =====================================================
   CATEGORY URL HELPER
====================================================== */

function getCategoryUrl(category: string, productCategory: string) {
  if (category === "body-massage") {
    return "/products/biomedical";
  }

  return `/products/${category}`;
}

/* =====================================================
   PRODUCT DETAIL PAGE
====================================================== */

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}) {
  const { category, slug } = await params;

  const product =
    products[`${category}/${slug}` as keyof typeof products];

  if (!product) {
    notFound();
  }

  const categoryUrl = getCategoryUrl(category, product.category);

  return (
    <main className="min-h-screen bg-white text-[#061426]">

      {/* =================================================
          HERO
      ================================================== */}

      <section className="relative overflow-hidden bg-[#061426] text-white">
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[130px]" />

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-12">

          {/* Breadcrumb */}

          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">

            <Link
              href="/products"
              className="transition hover:text-cyan-400"
            >
              Products
            </Link>

            <span>/</span>

            <Link
              href={categoryUrl}
              className="transition hover:text-cyan-400"
            >
              {product.category}
            </Link>

            <span>/</span>

            <span className="text-slate-300">
              {product.name}
            </span>

          </div>

          {/* Main Hero */}

          <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

            {/* PRODUCT IMAGE */}

            <div className="group relative">

              <div className="absolute -inset-4 rounded-[40px] bg-cyan-400/5 blur-2xl transition duration-700 group-hover:bg-cyan-400/10" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b1d32]">

                <div className="flex min-h-[420px] items-center justify-center p-8 md:min-h-[520px] md:p-12">

                  <Image
                    src={product.image}
                    alt={product.name}
                    width={1000}
                    height={800}
                    priority
                    unoptimized
                    className="h-auto max-h-[460px] w-full object-contain transition duration-700 ease-out group-hover:scale-105"
                  />

                </div>

                {/* Product Number */}

                <div className="absolute left-6 top-6 flex items-center gap-3">

                  <span className="text-xs tracking-[0.25em] text-slate-500">
                    PRODUCT
                  </span>

                  <span className="text-sm font-semibold text-cyan-400">
                    {product.number}
                  </span>

                </div>

              </div>

            </div>

            {/* PRODUCT CONTENT */}

            <div>

              <div className="flex items-center gap-4">

                <span className="h-px w-10 bg-cyan-400" />

                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
                  {product.label}
                </p>

              </div>

              <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
                {product.name}
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
                {product.description}
              </p>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href={`/contact?product=${encodeURIComponent(
                    product.name
                  )}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-cyan-400 px-7 py-4 text-sm font-semibold text-[#061426] transition hover:bg-white"
                >
                  Send Product Enquiry

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <Link
                  href={categoryUrl}
                  className="inline-flex items-center rounded-full border border-white/15 px-7 py-4 text-sm text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  Back to Collection
                </Link>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =================================================
          PRODUCT OVERVIEW
      ================================================== */}

      <section className="px-6 py-24 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                Product Overview
              </p>

              <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
                Built for
                <span className="block text-slate-400">
                  practical applications.
                </span>
              </h2>

            </div>

            <div>

              <p className="max-w-3xl text-xl leading-9 text-slate-600">
                {product.description}
              </p>

              <div className="mt-10 h-px w-full bg-slate-200" />

              <div className="mt-7 flex flex-wrap gap-x-12 gap-y-4 text-sm text-slate-500">

                <div>

                  <span className="block text-xs uppercase tracking-widest text-slate-400">
                    Category
                  </span>

                  <span className="mt-2 block font-medium text-[#061426]">
                    {product.category}
                  </span>

                </div>

                <div>

                  <span className="block text-xs uppercase tracking-widest text-slate-400">
                    Manufacturer
                  </span>

                  <span className="mt-2 block font-medium text-[#061426]">
                    Datchik Electronics
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          APPLICATIONS
      ================================================== */}

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-24 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                Applications
              </p>

              <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
                Where it
                <span className="block text-slate-400">
                  fits.
                </span>
              </h2>

            </div>

            <div className="border-t border-slate-300">

              {product.applications.map((application, index) => (

                <div
                  key={`${product.number}-${index}-${application}`}
                  className="group flex items-center justify-between border-b border-slate-300 py-7 transition hover:px-3"
                >

                  <div className="flex items-center gap-7">

                    <span className="text-xs font-semibold text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-xl font-medium">
                      {application}
                    </span>

                  </div>

                  <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600">
                    →
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          ENQUIRY CTA
      ================================================== */}

      <section className="px-6 py-24 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-[36px] bg-[#061426] px-8 py-16 md:px-16 md:py-20">

            <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[120px]" />

            <div className="relative max-w-3xl">

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Product Enquiry
              </p>

              <h2 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">

                Interested in

                <span className="block text-cyan-400">
                  {product.name}?
                </span>

              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                Have a requirement or want to know more about this
                product? Get in touch with the Datchik Electronics
                team.
              </p>

              <Link
                href={`/contact?product=${encodeURIComponent(
                  product.name
                )}`}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#061426] transition hover:bg-cyan-400"
              >
                Discuss Your Requirement

                <span>→</span>
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}