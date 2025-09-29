"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FileText,
  CheckCircle,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function PortalPage() {
  const portfolioItems = [
    { src: "/portfolio/classroom.jpeg", alt: "Smart Classrooms" },
    { src: "/portfolio/library.jpeg", alt: "Library" },
    { src: "/portfolio/playground.jpeg", alt: "Playground" },
    { src: "/portfolio/transport.jpeg", alt: "Transport" },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden text-white py-12 px-4 sm:px-6 md:px-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-700 animate-gradient-x"></div>

        {/* Wave Overlay */}
        <svg
          className="absolute bottom-0 left-0 w-full h-16 md:h-24 text-white opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            d="M0,96L60,85.3C120,75,240,53,360,74.7C480,96,600,160,720,192C840,224,960,224,1080,197.3C1200,171,1320,117,1380,90.7L1440,64V320H0Z"
          ></path>
        </svg>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Illustration */}
          <motion.div
            className="flex justify-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/portfolio/student.jpeg"
              alt="Student Illustration"
              width={700}
              height={700}
              className="drop-shadow-lg max-w-full h-auto"
            />
          </motion.div>

          {/* Text */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6">
              Welcome to the Student Portal
            </h1>
            <p className="text-base sm:text-lg opacity-90 max-w-xl mx-auto md:mx-0">
              A modern platform to apply, track your application, and explore
              our school portfolio.
            </p>
            <div className="mt-6 sm:mt-8">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-md"
              >
                Apply Now <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Main Portal Sections */}
      <section className="flex flex-col lg:flex-row flex-1 gap-6 p-4 sm:p-8">
        {/* Portfolio */}
        <motion.div
          className="lg:w-3/5 bg-gray-100 p-6 rounded-xl flex flex-col items-center h-[450px] sm:h-[500px] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-center">
            Our School Portfolio
          </h2>
          <p className="text-gray-600 mb-4 sm:mb-6 text-center max-w-lg text-sm sm:text-base">
            Explore our state-of-the-art facilities, modern classrooms, and
            vibrant student activities.
          </p>

          <Slider {...sliderSettings} className="w-full">
            {portfolioItems.map((item, idx) => (
              <div key={idx} className="px-2">
                <motion.div
                  className="relative group overflow-hidden rounded-xl shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={250}
                    className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <span className="text-white text-sm sm:text-lg font-semibold">
                      {item.alt}
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </motion.div>

        {/* Admission / Status */}
        <motion.div
          className="lg:w-2/5 flex flex-col gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Admission */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Start your admission application online quickly and easily.
            </p>
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 sm:px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition"
            >
              Start Application <FileText className="w-5 h-5" />
            </Link>
          </div>

          {/* Status Checker */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition flex items-center gap-4">
            <div className="flex-shrink-0 bg-blue-100 p-3 sm:p-4 rounded-full">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            </div>
            <div className="flex flex-col flex-1">
              <h2 className="text-xl sm:text-2xl font-bold text-blue-600">
                Check Application Status
              </h2>
              <p className="text-gray-600 mb-4 text-xs sm:text-sm">
                Track your application progress easily on our status page.
              </p>
              <Link
                href="/status"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 sm:px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition w-fit"
              >
                Check Status <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <motion.section
        className="bg-gradient-to-r from-gray-100 to-gray-200 py-12 sm:py-16 px-4 sm:px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-800">
          Need Assistance?
        </h2>
        <p className="mb-6 text-gray-600 text-sm sm:text-base">
          Our admission office is here to help with your queries and guidance.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Contact Us <Mail className="w-5 h-5" />
        </Link>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/apply" className="hover:text-white transition">
                  Apply
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-white transition">
                  Status
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <p>Email: support@schoolportal.com</p>
            <p>Phone: +92 300 1234567</p>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Follow Us
            </h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
                title="Facebook"
                className="hover:text-white transition"
              >
                <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Twitter profile"
                title="Twitter"
                className="hover:text-white transition"
              >
                <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our LinkedIn profile"
                title="LinkedIn"
                className="hover:text-white transition"
              >
                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 text-xs sm:text-sm mt-8">
          © {new Date().getFullYear()} Student Portal. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
