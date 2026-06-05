import { Briefcase } from "lucide-react";
import type { Experience } from "@/lib/types";

interface Props {
  experiences: Experience[];
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    month: "short",
    year: "numeric",
  });
}

export default function ExperienceSection({ experiences }: Props) {
  return (
    <section id="experience" className="py-24 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-slate-400">Perjalanan karir profesional saya</p>
        </div>

        {experiences.length === 0 ? (
          <p className="text-center text-slate-500">Belum ada pengalaman.</p>
        ) : (
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-transparent" />

            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-20">
                  <div className="absolute left-6 w-5 h-5 rounded-full bg-violet-500 border-4 border-slate-950" />
                  <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-violet-500/30 transition-colors">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                          <Briefcase size={18} className="text-violet-400" />
                          {exp.position}
                        </h3>
                        <p className="text-violet-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-sm text-slate-500 bg-slate-800 px-3 py-1 rounded-full">
                        {formatDate(exp.start_date)} —{" "}
                        {exp.is_current
                          ? "Sekarang"
                          : exp.end_date
                            ? formatDate(exp.end_date)
                            : ""}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
