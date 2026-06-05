import { ExternalLink, Code2 } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";

interface Props {
  items: PortfolioItem[];
}

export default function PortfolioSection({ items }: Props) {
  return (
    <section id="portofolio" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Portofolio
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Koleksi proyek yang telah saya kerjakan
          </p>
        </div>

        {items.length === 0 ? (
          <p className="text-center text-slate-500">Belum ada proyek.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="group bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-violet-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10"
              >
                <div className="h-48 bg-gradient-to-br from-violet-900/30 to-cyan-900/30 flex items-center justify-center">
                  <span className="text-4xl font-bold text-slate-700 group-hover:text-violet-500/50 transition-colors">
                    {item.title.charAt(0)}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                    {item.description}
                  </p>
                  {item.tech_stack.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tech_stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-3">
                    {item.project_url && (
                      <a
                        href={item.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300"
                      >
                        <ExternalLink size={14} /> Live
                      </a>
                    )}
                    {item.github_url && (
                      <a
                        href={item.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-slate-400 hover:text-white"
                      >
                        <Code2 size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
