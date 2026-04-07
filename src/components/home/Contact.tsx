"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-20 px-6">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Contact Me
          </h2>

          <p className="text-gray-400 mb-6">
            I&apos;m open to opportunities, collaborations, or just a quick chat.
            Feel free to reach out.
          </p>

          <div className="space-y-4 text-gray-300">
            <p>📧 Email: amitsengupta332@gmail.com</p>
            <p>📞 Phone: +880 01629532030</p>
            <p>💬 WhatsApp: +880 01629532030</p>
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-gray-900 border border-gray-800"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-gray-900 border border-gray-800"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full p-3 rounded bg-gray-900 border border-gray-800"
          ></textarea>

          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </motion.form>

      </div>
    </section>
  );
}