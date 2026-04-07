"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black text-white px-6">
      
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I&apos;m <span className="text-blue-500">Amit Sen</span>
          </h1>

          <p className="mt-4 text-gray-400 text-lg">
            I build fast, scalable, and user-focused web applications.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="px-6 py-3 border border-gray-500 rounded-lg"
            >
              View Projects
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Image
            src="/profile.png"
            alt="Amit Sen"
            width={200}
            height={200}
            className="rounded-full border-4 border-gray-700"
          />
        </motion.div>

      </div>
    </section>
  );
}