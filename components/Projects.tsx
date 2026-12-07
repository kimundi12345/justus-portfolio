import { Code, ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "API-Driven E-Commerce Platform",
      role: "Lead Developer (Final-Year Project)",
      description:
        "Engineered a multi-vendor e-commerce platform allowing vendors to manage real-time product, order, and inventory data. Integrated M-Pesa Daraja API for automated mobile payments and Google Maps API for delivery routing.",
      tech: ["React.js", "Django", "MySQL", "MongoDB", "RESTful APIs"],
      github: "https://github.com/kimundi12345", // Updated!
      live: "#",
    },
    {
      title: "Inventory & Product Management System",
      role: "Full-Stack Developer",
      description:
        "Built a secure, database-driven web application to track stock levels, supplier records, and order fulfillment in real-time. Implemented Role-Based Access Control (RBAC) and secure user authentication.",
      tech: ["Node.js", "Express.js", "MySQL", "Authentication"],
      github: "https://github.com/kimundi12345", // Updated!
      live: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 border-b-4 border-blue-600 inline-block pb-2">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-blue-600 font-medium mb-3">
                  {project.role}
                </p>
                <p className="text-slate-600 mb-4 text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold bg-slate-200 text-slate-700 px-2 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-slate-700 hover:text-black font-medium text-sm"
                  >
                    <Code size={16} /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
