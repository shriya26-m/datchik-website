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
      "The Heat Belt is a personal healthcare and wellness product designed to deliver soothing warmth to targeted body areas. It supports muscle relaxation and provides comfortable heat therapy for individuals experiencing everyday muscle stiffness and temporary discomfort. Heat therapy is commonly incorporated into personal wellness routines to help relax muscles and improve physical comfort. Whether used after extended working hours, physical activities, or during relaxation sessions, the Heat Belt offers a convenient approach to targeted warmth and personal care. It is suitable for home wellness applications when used according to the recommended product instructions.",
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
      "The Blood Pressure Monitor is an essential healthcare device designed to measure and monitor blood pressure and pulse rate conveniently. It helps individuals stay informed about their cardiovascular health by providing important readings that support regular health observation. Blood pressure monitoring plays an important role in identifying changes in blood pressure levels and maintaining awareness of overall cardiovascular health. Suitable for hospitals, clinics, diagnostic centres, and home healthcare environments, this device offers a convenient solution for routine blood pressure measurement and healthcare monitoring.",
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
    image: "/images/products/biomedical/thermometer.png",
    description:
      "The Digital Thermometer is an essential healthcare device designed to measure and display body temperature through a convenient digital measurement system. It helps individuals and healthcare professionals monitor temperature readings as part of routine health observation and general healthcare management. Body temperature monitoring is an important aspect of identifying changes in normal temperature and supporting timely health assessment. Designed for convenient everyday use, the device provides an accessible solution for temperature measurement in hospitals, clinics, diagnostic centres, and home healthcare environments. Its digital display and straightforward operation make it a practical choice for regular temperature monitoring and everyday healthcare requirements.",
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
    image: "/images/products/biomedical/ir-meter.png",
    description:
      "The Infrared Meter is an advanced temperature measurement device that uses infrared sensing technology to detect temperature without requiring direct physical contact. It offers a convenient approach to temperature measurement by detecting infrared energy emitted from an object or surface and converting it into a temperature reading. Non-contact measurement makes it particularly useful in situations where quick and convenient temperature monitoring is required. Depending on its measurement range and technical specifications, the device can support temperature assessment in healthcare environments, industrial applications, laboratories, and equipment monitoring. Its practical measurement approach makes it a valuable solution for applications where contact-free temperature detection is preferred.",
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
    image: "/images/products/biomedical/body-massager.png",
    description:
      "The Body Massager is a personal wellness device designed to deliver a comfortable and relaxing massage experience. It helps individuals manage everyday muscle tension and physical discomfort while promoting relaxation and overall well-being. Whether after a long working day, physical activity, or routine daily tasks, the device provides a convenient way to enjoy a soothing massage experience. Designed to support modern personal care needs, it can be used in home wellness environments and suitable professional settings where relaxation and muscle comfort are important. electronic wellness product designed for practical massage and comfort applications.",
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
      "The Therapeutic product is developed for healthcare and personal wellness applications, focusing on providing dedicated support for specific care and comfort requirements. Therapeutic healthcare solutions play an important role in modern wellness environments by supporting different applications through purpose-designed technologies and product functionality. This product is intended to complement appropriate healthcare routines and provide support according to its specific design and intended therapeutic purpose. Its applications may vary depending on the technology, operating principles, and features incorporated into the device. Designed with healthcare usability and practical application in mind, it represents a valuable addition to suitable therapeutic and wellness environments.",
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
      "Knee cap is a personal knee care product developed to provide comfortable support and coverage around the knee joint. It is designed for individuals who require additional support during daily movement, routine activities, and suitable physical exercises. Maintaining knee comfort is an important part of everyday mobility, particularly during activities that involve regular movement and physical effort. The product is intended to complement personal healthcare and wellness routines by offering a practical knee support solution. Its design and functionality make it suitable for personal care, fitness activities, and general knee support applications according to its intended use.",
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
      "Knee support sleeves is designed to support everyday knee care by providing comfortable coverage around the knee area during movement and physical activities. It offers a practical solution for individuals looking for additional knee support while performing daily tasks, exercise routines, and other physical activities. Comfortable knee support can play an important role in maintaining mobility and supporting an active lifestyle. Developed with everyday usability and personal comfort in mind, Knee-S can be incorporated into suitable personal healthcare and wellness routines. Its specific support features depend on the product's construction, materials, and intended application.",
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
      "The Posture Corrector is a personal wellness and support product designed to encourage better posture and upper-body alignment. It provides supportive coverage around the shoulder and upper-back areas, helping users become more aware of their body positioning during everyday activities. Maintaining proper posture awareness is particularly important for individuals who spend extended periods sitting, working at desks, or performing routine tasks that involve prolonged body positioning. The product offers a convenient support solution that can complement healthy posture habits and everyday wellness routines. It is suitable for home, office, and personal healthcare applications, depending on its design and recommended usage guidelines.",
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
      "The Pulse Monitor is a healthcare monitoring device designed to measure pulse rate and support routine health observation. Pulse rate is an important health parameter that helps individuals and healthcare professionals understand basic heart rate patterns during everyday activities and healthcare assessments. The device provides a convenient approach to pulse measurement, supporting regular monitoring in personal and professional healthcare environments. It can be used in hospitals, clinics, medical centres, and home healthcare settings where pulse rate measurement is required. Its practical functionality makes it a useful addition to modern healthcare monitoring solutions and routine personal health management.",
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
      "The Hot-Cold Therapy product is designed to provide flexible temperature-based care through both heating and cooling applications. Heat therapy can help support muscle relaxation and ease temporary stiffness, while cold therapy is commonly used to help manage temporary swelling and discomfort. This combination provides versatility for different personal care and recovery requirements, depending on the intended application. It can be incorporated into wellness routines following physical activities, everyday muscle discomfort, or suitable recovery practices. Designed for convenient personal care, it is suitable for home healthcare, sports recovery, and general wellness applications according to product instructions.",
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
      "The LEL Gas Detector with Display is an industrial safety device designed to detect combustible gas concentrations and support gas monitoring in commercial and industrial environments. Its integrated display allows users to view gas concentration readings directly, helping them stay informed about changing gas levels. Whether installed in manufacturing facilities, gas storage areas, laboratories, or processing plants, the detector supports routine monitoring and helps users identify potential gas leakage conditions. It offers a practical solution for environments where accessible on-device readings are required.",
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
      "The LEL Gas Detector without Display is an industrial safety device designed to detect combustible gas concentrations in commercial and industrial environments. Its display-free configuration is suitable for applications where readings are monitored through compatible external control panels or centralized monitoring systems. Whether installed in manufacturing facilities, gas storage areas, laboratories, or processing plants, the detector supports routine monitoring and helps users identify potential gas leakage conditions. It offers a practical solution for environments where external monitoring arrangements are preferred.",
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
    image: "/images/products/smart-solutions/towel-warmer-controller.jpeg",
    description:
      "The Towel Warmer Controller is an electronic control product intended for use with compatible towel warming equipment. Depending on its design, it may manage selected operating functions such as power control or temperature regulation within the host appliance. The available functions and control method depend on the specific model and circuit configuration. Before installation, confirm the controller's voltage and current ratings, sensor requirements if applicable, wiring connections, and compatibility with the towel warmer for proper operation.",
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
      "The Coffee Dispenser unit is an electronic or electromechanical product identified for use in coffee dispensing equipment. It may form part of a coffee machine's dispensing or control arrangement, depending on the supplied design. Its role is to support the intended beverage dispensing process within a compatible system. Before installation or replacement, check the exact model, electrical ratings, connector layout, mechanical fit, and equipment documentation to confirm that the unit matches the coffee machine and its operating requirements.",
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
    image: "/images/products/smart-solutions/ac-single-power-led.jpeg",
    description:
      "The AC Orthopaedic Kit – Single LED PCB is an electronic circuit board designed for integration into compatible orthopaedic equipment. Featuring a single LED indicator, it provides a visual indication of a designated operating status, depending on the circuit configuration. Designed for equipment requiring an AC-powered electronic arrangement, the PCB supports the intended control and indication functions of the connected device. It is suitable for compatible orthopaedic equipment applications where a compact PCB-based electronic solution is required.",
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
    image: "/images/products/smart-solutions/ac-3-status-led.jpeg",
    description:
      "The AC 3 Status LED unit is an LED-based indication component or assembly intended for compatible AC-powered equipment. Its name suggests a three-status indication arrangement, but the exact indicators and operating meanings depend on the product's circuit and documentation. It may be used to make selected equipment conditions visually identifiable to an operator. Confirm the status definitions, input voltage, wiring, current requirements, and compatibility with the target equipment before installation or use in the intended application.",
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
    image: "/images/products/smart-solutions/1led-3ac-volt.jpeg",
    description:
      "The AC Orthopaedic Kit is an electronic kit identified for use with compatible orthopaedic equipment operating from an AC power source. It may form part of a device's electrical or control arrangement, depending on the equipment design and kit configuration. Its intended function and connections must be confirmed against the product documentation and the host device requirements. Check the input ratings, connectors, wiring details, and compatibility before installation or servicing by a qualified person for safe operation.",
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
      "The DC Orthopaedic Controller Kit is an electronic control assembly identified for use with compatible orthopaedic equipment powered by a direct-current supply. It may support selected device control functions according to the host equipment and kit configuration. The exact operation, connections, and supported features should be confirmed using the product documentation. Before installation or servicing, verify the DC input rating, connector arrangement, wiring details, and compatibility with the intended orthopaedic device for reliable integration.",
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
      "The AC Single Power LED is an LED-based indicator intended to show a power-related status in compatible AC-powered electronic equipment. It provides a visual indication when connected within a circuit designed for its electrical ratings. The precise indication behavior depends on the product's internal circuit and the equipment in which it is installed. Before use, verify the input voltage, wiring arrangement, current limitation, mounting method, and compatibility with the host device and its electrical requirements.",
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
    image: "/images/products/smart-solutions/Body massager controller kit.jpeg",
    description:
      "The Body Massager Controller Kit is an electronic control assembly intended for use in compatible body massager equipment. Depending on its design, it may provide the control interface or electronic functions needed to operate selected features of the host device. Its exact functions, connections, and supported operating modes depend on the kit configuration. Before installation, verify the model compatibility, supply requirements, connector arrangement, wiring diagram, and operating instructions for the massager to ensure proper integration and operation.",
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
      "The Panel Light is an indoor lighting product designed to provide broad and generally even illumination across a designated area. Its panel-style form can be suitable for offices, classrooms, homes, retail spaces, and other interiors, subject to the product's design and installation requirements. It can be incorporated into ceiling lighting layouts to support everyday visibility. Check the panel dimensions, mounting type, wattage, lumen output, color temperature, and electrical ratings before installation to ensure suitability.",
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
      "The Floodlight is a lighting product designed to illuminate larger areas with a broad distribution of light. Depending on its specifications, it may be suitable for outdoor spaces, building exteriors, work areas, parking zones, and other locations requiring area lighting. It can support visibility during routine activities and help light designated spaces after dark. Before selection, check the product's wattage, lumen output, beam angle, protection rating, mounting arrangement, and installation requirements for the intended application.",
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
    image: "/images/products/lighting/streetlight.png",
    description:
      "The Street Light is an outdoor lighting product intended for illuminating roads, pathways, campuses, parking areas, and other designated outdoor spaces. It can support visibility for pedestrians and vehicles when selected and installed according to the site's lighting requirements. The appropriate model depends on road width, pole height, spacing, light distribution, and environmental conditions. Check the product's wattage, lumen output, beam characteristics, protection rating, mounting arrangement, and electrical specifications before installation for the intended location.",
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
    image: "/images/products/lighting/LedBulb.png",

    description:
      "The LED Bulb is a general-purpose lighting product designed to provide illumination in compatible fixtures and sockets. It uses light-emitting diode technology to produce light when supplied with the required electrical input. Suitable applications may include homes, offices, shops, and other everyday spaces, depending on the bulb's specifications. Before use, check the base type, voltage rating, wattage, brightness, color temperature, and fixture compatibility to ensure the selected bulb meets the lighting requirements of the intended space.",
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
      "The AC-DC Unit is an electronic power solution designed to convert alternating current into direct current for compatible devices and applications. It supports equipment that requires a DC power supply while operating from an AC source. Its use depends on the voltage, current, and electrical ratings specified for the connected system. Suitable applications may include electronic products, control equipment, and other installations requiring an appropriate AC-to-DC power conversion arrangement for reliable operation and electrical compatibility.",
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
    image: "/images/products/lighting/light.png",

    description:
      "The Concealed Light is designed for lighting installations where the light source or fixture is intended to remain discreet within the surrounding interior. It can be considered for suitable residential, commercial, and architectural spaces where a neat ceiling or surface appearance is preferred. The product supports general interior lighting design while keeping the fixture visually integrated with its surroundings. Installation should follow the product's specified dimensions, electrical requirements, mounting method, and lighting characteristics for optimal suitability.",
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
    label:
      "Slim Design | Energy Efficient | Long Life | Low Power Consumption | Uniform Lighting",
    image: "/images/products/lighting/slim.png",
    description:
      "The Slim Light is a low-profile lighting product intended for installations where a streamlined fixture design is preferred. Its compact form may suit selected residential, commercial, or interior applications, depending on the model and its mounting arrangement. It provides a lighting option for spaces where fixture depth or visual bulk may need to be limited. Before installation, review the product dimensions, mounting method, electrical ratings, light output, and compatibility with the intended surface or ceiling structure and installation requirements.",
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
  "lighting/Cob-LED-Spot-Light": {
    number: "08",
    name: "Cob-Led-Spot-Light",
    category: "Lighting",
    label:
      "High Brightness | Energy Efficient | Focused Lighting | Long Life | Low Power Consumption | Compact Design",
    image: "/images/products/lighting/cobled.png",
    description:
      "The COB LED is a light-emitting component in which multiple LED chips are arranged closely together on a single substrate. This configuration creates a compact light source for compatible lighting products and fixtures. It can be used in applications where concentrated illumination and a compact LED arrangement are required. Selection should be based on the specified electrical ratings, color temperature, light output, thermal management, and fixture compatibility for the intended installation and operating conditions.",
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
    label:
      "Flexible Design | Energy Efficient | Low Power Consumption | Long Life | Easy Installation | Decorative Lighting",
    image: "/images/products/lighting/strip.png",
    description:
      "The Strip Light is a linear lighting product intended for applications where continuous or accent illumination is desired. Depending on its construction and specifications, it may be used along cabinets, shelves, ceilings, display areas, or architectural features. It can support decorative lighting layouts and selected task-lighting arrangements. Before installation, confirm the strip length, voltage, power requirement, color options, control method, protection rating, and compatible power supply or accessories for the intended application and installation environment.",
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
    label:
      "Solar Powered | Energy Efficient | Eco-Friendly | Weather Resistant | Long Life | Low Maintenance | Outdoor Lighting",
    image: "/images/products/lighting/solarlight.png",
    description:
      "The Solar Light is an outdoor lighting product designed to operate using energy collected through a solar panel and stored for later use, where these features are included in the supplied model. It may be suitable for pathways, gardens, entrances, and other locations with adequate solar exposure. Its performance depends on sunlight availability, battery capacity, installation position, and product specifications. Review the operating method, charging requirements, brightness, protection rating, and mounting instructions before use and installation.",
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
    label:
      "High Brightness | Energy Efficient | Long Life | Low Maintenance | Wide Beam Angle | Industrial Lighting",
    image: "/images/products/lighting/bay.png",
    description:
      "The Bay Light is a lighting product intended for illuminating indoor areas where overhead lighting is required. Its design can be considered for suitable commercial, industrial, or utility spaces, depending on the product's actual construction and light output. It helps provide a dedicated lighting point for everyday visibility and working activities. Before installation, users should check the fixture dimensions, electrical ratings, mounting requirements, and lighting specifications to ensure compatibility with the intended location and application requirements.",
    applications: [
      "Warehouses & Storage Facilities",
      "Factories & Industrial Units",
      "Manufacturing Plants",
      "Shopping Malls",
      "Commercial Buildings",
      "Workshops & Garages",
      "Sports Facilities",
    ],

    // Product detail
    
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

  const product = products[`${category}/${slug}` as keyof typeof products];

  if (!product) {
    notFound();
  }

  const categoryUrl = getCategoryUrl(category, product.category);

  return (
    <main className="min-h-screen bg-white text-[#061426]">
      {/* =================================================
          HERO
      ================================================== */}

      <section className="relative overflow-hidden bg-[#0f172a] text-white">
        <div className="pointer-events-none absolute -right-40 top-10 h-[300px] w-[500px] rounded-full bg-cyan-400/10 blur-[130px]" />

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-12">
          {/* Breadcrumb */}

          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <Link href="/products" className="transition hover:text-cyan-400">
              Products
            </Link>

            <span>/</span>

            <Link href={categoryUrl} className="transition hover:text-cyan-400">
              {product.category}
            </Link>

            <span>/</span>

            <span className="text-slate-300">{product.name}</span>
          </div>

          {/* Main Hero */}

          <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            {/* PRODUCT IMAGE */}

            <div className="group relative">
              <div className="absolute -inset-4 rounded-[40px]  bg-[#dff2fc] blur-2xl transition duration-700 group-hover:bg-cyan-400/10" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0284c7]">
                <div className="flex min-h-[420px] items-center justify-center p-8 md:min-h-[520px] md:p-12">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={1000}
                    height={800}
                    priority
                    unoptimized
                    className="h-auto max-h-[460px] w-full shadow-[0_0_40px_rgba(255,165,0,0.9)] object-contain transition duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Product Number */}

                <div className="absolute left-6 top-6 flex items-center gap-3">
                  <span className="text-xl tracking-[0.25em] text-slate-50">
                    PRODUCT
                  </span>

                  <span className="text-xl font-semibold text-cyan-50">
                    {product.number}
                  </span>
                </div>
              </div>
            </div>

            {/* PRODUCT CONTENT */}

            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-cyan-400" />

                <p className="text-xl font-semibold uppercase tracking-[0.3em] text-cyan-400">
                  {product.label}
                </p>
              </div>

              <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
                {product.name}
              </h1>

              <p className="mt-7 w-[135%]   max-w-none text-xl leading-8 text-slate-50 text-justify">
                {product.description}
              </p>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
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

            <div className="w-full min-w-0 max-w-full">
              <p className="w-full min-w-0 max-w-full break-words text-xl leading-9 text-slate-600">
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
                <span className="block text-slate-400">fits.</span>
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

                    <span className="text-xl font-medium">{application}</span>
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
                <span className="block text-cyan-400">{product.name}?</span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                Have a requirement or want to know more about this product? Get
                in touch with the Datchik Electronics team.
              </p>

              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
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
