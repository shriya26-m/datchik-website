"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Container from "./Container";

/* =========================================================
   AC ORTHOPAEDIC KIT - 4 PRODUCTS
========================================================= */

const acOrthopaedicKits = [
  {
    name: "AC Orthopaedic Controller Kit - Single Power LED",
    href: "/products/smart-solutions/ac-orthopaedic-kit",
  },
  {
    name: "AC Orthopaedic Controller Kit - 3 Status LEDs",
    href: "/products/smart-solutions/ac-orthopaedic-kit-status",
  },
  {
    name: "AC Orthopaedic Controller Kit - 3 AC Voltage LEDs",
    href: "/products/smart-solutions/ac-orthopaedic-kit-voltage",
  },
  {
    name: "AC Orthopaedic Kit - Single LED PCB",
    // NOTE: apne route folder ka naam check karein (yahan "orthopadic" likha hai)
    href: "/products/smart-solutions/orthopadic-kit",
  },
];

/* =========================================================
   PRODUCT CATEGORIES
========================================================= */

type Product = {
  name: string;
  href: string;
};

type ProductCategory = {
  name: string;
  products: Product[];
};

const productCategories: ProductCategory[] = [
  { name: "Biomedical", products: [] },
  { name: "Gas Detection", products: [] },
  { name: "Lighting", products: [] },
];

/* =========================================================
   SERVICES
========================================================= */

const serviceCategories = [
  {
    name: "Smart IoT Solutions",
    shortName: "Smart IoT",
    href: "/services/smart-iot",
  },
  {
    name: "PCB Designing & Layout",
    shortName: "PCB Design",
    href: "/services/pcb-design",
  },
  {
    name: "Embedded Development",
    shortName: "Embedded",
    href: "/services/embedded-development",
  },
  {
    name: "UX/UI Development",
    shortName: "UX/UI",
    href: "/services/ui-ux",
  },
  {
    name: "Prototype Assembly",
    shortName: "Prototype",
    href: "/services/prototype-assembly",
  },
];

/* =========================================================
   NAVBAR
========================================================= */

export default function Navbar() {
  /* DESKTOP STATES */
  const [productsOpen, setProductsOpen] = useState(false);
  const [acOrthopaedicOpen, setAcOrthopaedicOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  /* MOBILE STATES */
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSmartSolutionsOpen, setMobileSmartSolutionsOpen] =
    useState(false);
  const [mobileACOrthopaedicOpen, setMobileACOrthopaedicOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  /* HEADER REF (outside click ke liye) */
  const headerRef = useRef<HTMLElement>(null);

  /* CLOSE MOBILE MENU */
  const closeMenu = () => {
    setMenuOpen(false);
    setMobileProductsOpen(false);
    setMobileSmartSolutionsOpen(false);
    setMobileACOrthopaedicOpen(false);
    setMobileServicesOpen(false);
  };

  /* CLOSE ALL MENUS */
  const closeAllMenus = () => {
    setProductsOpen(false);
    setAcOrthopaedicOpen(false);
    setServicesOpen(false);
    closeMenu();
  };

  /* OUTSIDE CLICK + ESCAPE KEY */
  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeAllMenus();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAllMenus();
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* TOGGLES */
  const toggleProducts = () => {
    setProductsOpen((prev) => !prev);
    setServicesOpen(false);
    setAcOrthopaedicOpen(false);
  };

  const toggleACOrthopaedic = () => {
    setAcOrthopaedicOpen((prev) => !prev);
  };

  const toggleServices = () => {
    setServicesOpen((prev) => !prev);
    setProductsOpen(false);
    setAcOrthopaedicOpen(false);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white shadow-md">
      <Container className="flex h-16 items-center justify-between">
        {/* LOGO */}

        <Link href="/" onClick={closeAllMenus}>
          <Image
            src="/images/logo/datchiklogo.png"
            alt="Datchik Electronics"
            width={180}
            height={60}
            priority
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================== */}

        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {/* HOME */}

          <Link
            href="/"
            onClick={closeAllMenus}
            className="rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
          >
            Home
          </Link>

          {/* ABOUT */}

          <Link
            href="/about"
            onClick={closeAllMenus}
            className="rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
          >
            About
          </Link>

          {/* PRODUCTS
              (wrapper me "relative" nahi hai: dropdown header ke
              center me khulta hai) */}

          <div>
            <button
              type="button"
              onClick={toggleProducts}
              aria-expanded={productsOpen}
              aria-haspopup="true"
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
            >
              <span>Products</span>

              <span
                aria-hidden="true"
                className={`text-xs transition-transform duration-300 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {/* PRODUCTS DROPDOWN */}

            {productsOpen && (
              <div className="absolute left-1/2 top-full z-[100] w-[min(1050px,calc(100vw-2rem))] -translate-x-1/2">
                <div className="mt-3 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl">
                  {/* HEADER */}

                  <div className="mb-6 border-b border-slate-200 pb-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">
                      Product Portfolio
                    </p>

                    <h3 className="mt-2 text-xl font-semibold text-slate-900">
                      Explore Datchik Products
                    </h3>
                  </div>

                  {/* FOUR MAIN COLUMNS */}

                  <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                    {/* BIOMEDICAL */}

                    <div>
                      <Link
                        href="/products/biomedical"
                        onClick={closeAllMenus}
                        className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                      >
                        Biomedical
                      </Link>

                      <div className="mt-3 space-y-3">
                        {productCategories[0].products.map((product) => (
                          <Link
                            key={`desktop-biomedical-${product.name}`}
                            href={product.href}
                            onClick={closeAllMenus}
                            className="block text-sm leading-5 text-slate-500 transition hover:translate-x-1 hover:text-sky-600"
                          >
                            {product.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* GAS DETECTION */}

                    <div>
                      <Link
                        href="/products/gas-detector"
                        onClick={closeAllMenus}
                        className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                      >
                        Gas Detection
                      </Link>

                      <div className="mt-3 space-y-3">
                        {productCategories[1].products.map((product) => (
                          <Link
                            key={`desktop-gas-${product.name}`}
                            href={product.href}
                            onClick={closeAllMenus}
                            className="block text-sm leading-5 text-slate-500 transition hover:translate-x-1 hover:text-sky-600"
                          >
                            {product.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* SMART SOLUTIONS */}

                    <div>
                      <Link
                        href="/products/smart-solutions"
                        onClick={closeAllMenus}
                        className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                      >
                        Smart Solutions
                      </Link>

                      <div className="mt-3 space-y-2">
                        {/* AC ORTHOPAEDIC KIT TOGGLE */}

                        {/* AC PRODUCTS */}

                        {acOrthopaedicOpen && (
                          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
                            <div className="space-y-1">
                              {acOrthopaedicKits.map((kit) => (
                                <Link
                                  key={`desktop-ac-${kit.href}`}
                                  href={kit.href}
                                  onClick={closeAllMenus}
                                  className="block rounded-lg px-3 py-2.5 text-sm leading-5 text-slate-600 transition hover:bg-white hover:text-sky-600"
                                >
                                  {kit.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* LIGHTING */}

                    <div>
                      <Link
                        href="/products/lighting"
                        onClick={closeAllMenus}
                        className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                      >
                        Lighting
                      </Link>

                      <div className="mt-3 space-y-3">
                        {productCategories[2].products.map((product) => (
                          <Link
                            key={`desktop-lighting-${product.name}`}
                            href={product.href}
                            onClick={closeAllMenus}
                            className="block text-sm leading-5 text-slate-500 transition hover:translate-x-1 hover:text-sky-600"
                          >
                            {product.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SERVICES */}

          <div>
            <button
              type="button"
              onClick={toggleServices}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
            >
              <span>Services</span>

              <span
                aria-hidden="true"
                className={`text-xs transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {/* SERVICES DROPDOWN */}

            {servicesOpen && (
              <div className="absolute left-1/2 top-full z-[100] w-[min(700px,calc(100vw-2rem))] -translate-x-1/2">
                <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl">
                  <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">
                        Engineering Services
                      </p>

                      <h3 className="mt-2 text-xl font-semibold text-slate-900">
                        Explore Our Services
                      </h3>
                    </div>

                    <Link
                      href="/services"
                      onClick={closeAllMenus}
                      className="text-sm font-semibold text-sky-600 hover:text-sky-700"
                    >
                      View All Services →
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-10 gap-y-1">
                    {serviceCategories.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        onClick={closeAllMenus}
                        className="group/service flex items-center justify-between border-b border-slate-100 py-4 transition hover:border-sky-200"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-800 transition group-hover/service:text-sky-600">
                            {service.name}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {service.shortName}
                          </p>
                        </div>

                        <span className="text-slate-300 transition group-hover/service:translate-x-1 group-hover/service:text-sky-500">
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CONTACT */}

          <Link
            href="/contact"
            onClick={closeAllMenus}
            className="rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
          >
            Contact
          </Link>

          <Link
            href="/event"
            onClick={closeAllMenus}
            className="rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
          >
            Event &amp; Media
          </Link>

          <Link
            href="/stem"
            onClick={closeAllMenus}
            className="rounded-lg px-4 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-sky-500 hover:text-white"
          >
            STEM Eduction Program
          </Link>
        </nav>

        {/* GET QUOTE */}

        <Link
          href="/contact"
          onClick={closeAllMenus}
          className="hidden rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg md:inline-flex"
        >
          Get Quote
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </Container>

      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`overflow-y-auto border-t border-slate-100 bg-white transition-all duration-300 md:hidden ${
          menuOpen
            ? "visible max-h-[calc(100vh-4rem)] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <Container className="py-4">
          <nav aria-label="Mobile" className="flex flex-col">
            {/* HOME */}

            <Link
              href="/"
              onClick={closeMenu}
              className="border-b border-slate-100 py-4 font-medium text-slate-700"
            >
              Home
            </Link>

            {/* ABOUT */}

            <Link
              href="/about"
              onClick={closeMenu}
              className="border-b border-slate-100 py-4 font-medium text-slate-700"
            >
              About
            </Link>

            {/* MOBILE PRODUCTS */}

            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              className="flex items-center justify-between border-b border-slate-100 py-4 text-left font-medium text-slate-700"
              aria-expanded={mobileProductsOpen}
            >
              <span>Products</span>

              <span aria-hidden="true">{mobileProductsOpen ? "−" : "+"}</span>
            </button>

            {mobileProductsOpen && (
              <div className="bg-slate-50 px-4 py-4">
                {/* VIEW ALL */}

                <Link
                  href="/products"
                  onClick={closeMenu}
                  className="mb-5 block font-semibold text-sky-600"
                >
                  View All Products →
                </Link>

                {/* BIOMEDICAL */}

                <div className="mb-6">
                  <Link
                    href="/products/biomedical"
                    onClick={closeMenu}
                    className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                  >
                    Biomedical
                  </Link>

                  <div className="mt-3 space-y-3">
                    {productCategories[0].products.map((product) => (
                      <Link
                        key={`mobile-biomedical-${product.name}`}
                        href={product.href}
                        onClick={closeMenu}
                        className="block text-sm text-slate-600 hover:text-sky-600"
                      >
                        {product.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* GAS DETECTION */}

                <div className="mb-6">
                  <Link
                    href="/products/gas-detector"
                    onClick={closeMenu}
                    className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                  >
                    Gas Detection
                  </Link>

                  <div className="mt-3 space-y-3">
                    {productCategories[1].products.map((product) => (
                      <Link
                        key={`mobile-gas-${product.name}`}
                        href={product.href}
                        onClick={closeMenu}
                        className="block text-sm text-slate-600 hover:text-sky-600"
                      >
                        {product.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* SMART SOLUTIONS
                    (Link aur toggle button alag hain: button ke andar
                    Link rakhna invalid HTML hai) */}

                <div className="mb-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <Link
                      href="/products/smart-solutions"
                      onClick={closeMenu}
                      className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                    >
                      Smart Solutions
                    </Link>
                  </div>

                  {mobileSmartSolutionsOpen && (
                    <div className="mt-4 pl-2">
                      {/* AC ORTHOPAEDIC KIT TOGGLE */}

                      <button
                        type="button"
                        onClick={() =>
                          setMobileACOrthopaedicOpen((prev) => !prev)
                        }
                        aria-expanded={mobileACOrthopaedicOpen}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600"
                      >
                        <span>AC Orthopaedic Kit</span>
                        <span aria-hidden="true">
                          {mobileACOrthopaedicOpen ? "−" : "+"}
                        </span>
                      </button>

                      {/* AC PRODUCTS */}

                      {mobileACOrthopaedicOpen && (
                        <div className="mt-2 space-y-1 rounded-lg bg-white p-2">
                          {acOrthopaedicKits.map((kit) => (
                            <Link
                              key={`mobile-ac-${kit.href}`}
                              href={kit.href}
                              onClick={closeMenu}
                              className="block rounded-md px-3 py-2 text-sm leading-5 text-slate-600 transition hover:bg-sky-50 hover:text-sky-600"
                            >
                              {kit.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* LIGHTING */}

                <div className="mb-3">
                  <Link
                    href="/products/lighting"
                    onClick={closeMenu}
                    className="inline-flex rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 hover:shadow-lg"
                  >
                    Lighting
                  </Link>

                  <div className="mt-3 space-y-3">
                    {productCategories[2].products.map((product) => (
                      <Link
                        key={`mobile-lighting-${product.name}`}
                        href={product.href}
                        onClick={closeMenu}
                        className="block text-sm text-slate-600 hover:text-sky-600"
                      >
                        {product.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MOBILE SERVICES */}

            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="flex items-center justify-between border-b border-slate-100 py-4 text-left font-medium text-slate-700"
              aria-expanded={mobileServicesOpen}
            >
              <span>Services</span>

              <span aria-hidden="true">{mobileServicesOpen ? "−" : "+"}</span>
            </button>

            {mobileServicesOpen && (
              <div className="bg-slate-50 px-4 py-4">
                <Link
                  href="/services"
                  onClick={closeMenu}
                  className="mb-5 block font-semibold text-sky-600"
                >
                  View All Services →
                </Link>

                <div className="space-y-1">
                  {serviceCategories.map((service) => (
                    <Link
                      key={`mobile-service-${service.name}`}
                      href={service.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between border-b border-slate-100 py-3 text-sm text-slate-600 transition hover:text-sky-500"
                    >
                      <span>{service.name}</span>

                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* CONTACT */}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="border-b border-slate-100 py-4 font-medium text-slate-700"
            >
              Contact
            </Link>

            <Link
              href="/event"
              onClick={closeMenu}
              className="border-b border-slate-100 py-4 font-medium text-slate-700"
            >
              Event &amp; Media
            </Link>

            <Link
              href="/stem"
              onClick={closeMenu}
              className="border-b border-slate-100 py-4 font-medium text-slate-700"
            >
              STEM Education Program
            </Link>

            {/* GET QUOTE */}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-5 flex justify-center rounded-lg bg-sky-500 px-6 py-3.5 font-semibold text-white"
            >
              Get Quote
            </Link>
          </nav>
        </Container>
      </div>
    </header>
  );
}
