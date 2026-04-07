/* eslint-disable @typescript-eslint/no-explicit-any */
import { projects } from "@/data/projects";

export default function ProjectDetails({ params }: any) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-black text-white p-10">
      
      <h1 className="text-4xl font-bold mb-4">
        {project.title}
      </h1>

      <p className="text-gray-400 mb-4">
        {project.description}
      </p>

      <p className="mb-2">
        <strong>Tech:</strong> {project.tech.join(", ")}
      </p>

      <p className="mb-2">
        <strong>Challenges:</strong> {project.challenges}
      </p>

      <p className="mb-6">
        <strong>Future Plans:</strong> {project.future}
      </p>

      <div className="flex gap-4">
        <a href={project.live} target="_blank">Live</a>
        <a href={project.github} target="_blank">GitHub</a>
      </div>

    </div>
  );
}