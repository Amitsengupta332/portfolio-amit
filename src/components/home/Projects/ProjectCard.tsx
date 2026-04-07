/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }: any) {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:scale-105 transition">
      
      <Image
        src={project.image}
        alt={project.title}
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t: string) => (
            <span
              key={t}
              className="text-sm bg-gray-800 px-2 py-1 rounded"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/project/${project.id}`}
          className="text-blue-500 hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}