"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";

function SkillCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
      <h3 className="text-xl font-semibold mb-4 text-blue-500">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-black text-white py-20 px-6">
      
      <div className="max-w-6xl mx-auto">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <SkillCard title="Frontend" items={skills.frontend} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <SkillCard title="Backend" items={skills.backend} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <SkillCard title="Tools" items={skills.tools} />
          </motion.div>

        </div>
      </div>

    </section>
  );
}