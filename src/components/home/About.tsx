"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="bg-black text-white py-20 px-6">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Image
            src="/profile.png"
            alt="Amit Sen"
            width={300}
            height={300}
            className="rounded-2xl border border-gray-700"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-400 leading-relaxed mb-4">
            I started my journey in programming with curiosity but quickly realized 
            that building real-world applications is what excites me the most. 
            Over time, I shifted my focus toward full stack development and solving 
            practical problems through code.
          </p>

          <p className="text-gray-400 leading-relaxed mb-4">
            I enjoy working on projects that involve system design, performance, and 
            user experience. Instead of just writing code, I try to understand how 
            things work behind the scenes and how to make them better.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Outside of programming, I like exploring new technologies, improving my 
            problem-solving skills, and continuously pushing myself to become a 
            better developer.
          </p>

        </motion.div>
      </div>

    </section>
  );
}