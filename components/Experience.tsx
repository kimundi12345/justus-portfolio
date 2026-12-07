export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 border-b-4 border-blue-600 inline-block pb-2">
          Experience & Education
        </h2>

        <div className="space-y-12">
          {/* Work Experience */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              Work Experience
            </h3>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-600">
              <h4 className="font-bold text-lg text-slate-900">ICT Attaché</h4>
              <p className="text-slate-600 font-medium">
                Makueni County Government - ICT Department
              </p>
              <p className="text-sm text-slate-500 mb-4">
                May 2025 – August 2025 (and May 2026 – August 2026)
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
                <li>
                  Provided frontline ICT support, diagnosing hardware, software,
                  and network incidents.
                </li>
                <li>
                  Executed system upgrades, OS configurations, and scheduled
                  data backups.
                </li>
                <li>
                  Performed hardware diagnostics, repairs, and workstation
                  deployments.
                </li>
                <li>
                  Maintained LAN infrastructure and administered role-based user
                  access permissions.
                </li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              Education & Certifications
            </h3>
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-slate-800">
                <h4 className="font-bold text-lg text-slate-900">
                  BSc. Computer Science
                </h4>
                <p className="text-slate-600">
                  Meru University of Science and Technology
                </p>
                <p className="text-sm text-blue-600 font-medium mt-1">
                  Second Class Honours (Upper Division) | Graduated: Oct 2026
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-slate-400">
                <h4 className="font-bold text-slate-900">
                  Introduction to Cybersecurity
                </h4>
                <p className="text-slate-600">
                  Cisco Networking Academy (2026)
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-slate-400">
                <h4 className="font-bold text-slate-900">
                  Communication Skills & Workplace Readiness
                </h4>
                <p className="text-slate-600">BrighterMonday</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
