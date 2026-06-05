import type { Skill } from "@/lib/types";

interface Props {
  skills: Skill[];
}

export default function SkillsSection({ skills }: Props) {
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section id="skill" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Skill
            </span>
          </h2>
          <p className="text-slate-400">Teknologi dan keahlian yang saya kuasai</p>
        </div>

        {skills.length === 0 ? (
          <p className="text-center text-slate-500">Belum ada skill.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((category) => (
              <div
                key={category}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-violet-400" />
                  {category}
                </h3>
                <div className="space-y-4">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill) => (
                      <div key={skill.id}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-slate-300">
                            {skill.name}
                          </span>
                          <span className="text-sm text-slate-500">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-1000"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
