export default function Skills() {
  const skillCategories = [
    {
      title: "Software & Web",
      skills: ["Python", "Django", "React.js", "Node.js", "Express.js", "PHP", "RESTful APIs", "HTML5", "CSS3"]
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB", "Relational DB Design", "Data Security", "Backup & Recovery"]
    },
    {
      title: "Systems & Networking",
      skills: ["Windows 10/11", "Linux", "LAN/WAN Config", "Network Troubleshooting", "Hardware Diagnostics"]
    },
    {
      title: "Cybersecurity & Tools",
      skills: ["Cisco Cybersecurity", "RBAC", "Git", "VS Code", "Power BI", "MS Office Suite"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 border-b-4 border-blue-600 inline-block pb-2">
          Technical Skills
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}