import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-900 text-white pt-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-blue-400 font-semibold tracking-wide uppercase mb-4">
          Computer Science Graduate
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Justus Ngemu <span className="text-blue-500">Kimundi</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Full-Stack Developer & ICT Support Specialist. Building secure,
          scalable digital solutions and ensuring seamless IT operations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View My Projects <ArrowRight size={20} />
          </a>
          <a
            href="/Justus_Ngemu_CV.pdf"
            download
            className="flex items-center justify-center gap-2 border border-slate-600 hover:border-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Download CV <Download size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
