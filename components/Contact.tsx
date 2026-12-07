import { Mail, Phone, MapPin, Code, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 border-b-4 border-blue-600 inline-block pb-2">
          Get In Touch
        </h2>
        <p className="text-slate-600 mb-8 max-w-lg mx-auto">
          I am currently open to new opportunities, internships, and
          collaborations. Feel free to reach out via email, phone, or WhatsApp!
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto text-left">
          {/* Email */}
          <a
            href="mailto:jkimundi2001@gmail.com"
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100"
          >
            <div className="bg-blue-100 p-3 rounded-full text-blue-600 flex-shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Email</p>
              <p className="text-slate-800 font-semibold text-sm">
                jkimundi2001@gmail.com
              </p>
            </div>
          </a>

          {/* Phone & WhatsApp */}
          <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
            <div className="bg-green-100 p-3 rounded-full text-green-600 flex-shrink-0">
              <MessageCircle size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">
                Phone / WhatsApp
              </p>
              <a
                href="https://wa.me/254740315229"
                target="_blank"
                rel="noreferrer"
                className="block text-slate-800 font-semibold text-sm hover:text-green-600 transition-colors"
              >
                +254 740 315 229
              </a>
              <a
                href="https://wa.me/254740226915"
                target="_blank"
                rel="noreferrer"
                className="block text-slate-800 font-semibold text-sm hover:text-green-600 transition-colors"
              >
                +254 740 226 915
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600 flex-shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Location</p>
              <p className="text-slate-800 font-semibold text-sm">
                Nairobi, Kenya
              </p>
            </div>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/kimundi12345"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100"
          >
            <div className="bg-blue-100 p-3 rounded-full text-blue-600 flex-shrink-0">
              <Code size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">GitHub</p>
              <p className="text-slate-800 font-semibold text-sm">
                github.com/kimundi12345
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
