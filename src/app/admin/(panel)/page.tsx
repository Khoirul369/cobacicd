import { createClient } from "@/lib/supabase/server";
import {
  FolderOpen,
  Briefcase,
  Wrench,
  MessageSquare,
  Mail,
} from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: portfolioCount },
    { count: experienceCount },
    { count: skillCount },
    { count: messageCount },
    { count: unreadCount },
  ] = await Promise.all([
    supabase.from("portfolio_items").select("*", { count: "exact", head: true }),
    supabase.from("experiences").select("*", { count: "exact", head: true }),
    supabase.from("skills").select("*", { count: "exact", head: true }),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }),
    supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("is_read", false),
  ]);

  const stats = [
    {
      label: "Portofolio",
      count: portfolioCount ?? 0,
      icon: FolderOpen,
      href: "/admin/portfolio",
      color: "text-violet-400",
    },
    {
      label: "Experience",
      count: experienceCount ?? 0,
      icon: Briefcase,
      href: "/admin/experience",
      color: "text-cyan-400",
    },
    {
      label: "Skill",
      count: skillCount ?? 0,
      icon: Wrench,
      href: "/admin/skills",
      color: "text-emerald-400",
    },
    {
      label: "Pesan",
      count: messageCount ?? 0,
      icon: MessageSquare,
      href: "/admin/messages",
      color: "text-amber-400",
      badge: unreadCount ?? 0,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
      <p className="text-slate-400 text-sm mb-8">
        Selamat datang di panel admin portfolio Anda.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-violet-500/30 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <Icon size={24} className={stat.color} />
                {stat.badge !== undefined && stat.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs bg-amber-500/20 text-amber-400 rounded-full">
                    {stat.badge} baru
                  </span>
                )}
              </div>
              <p className="text-3xl font-bold text-white">{stat.count}</p>
              <p className="text-sm text-slate-400 group-hover:text-slate-300">
                {stat.label}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Mail size={20} className="text-violet-400" />
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/profile"
            className="px-4 py-2 bg-violet-600/20 text-violet-300 rounded-lg text-sm hover:bg-violet-600/30 transition-colors"
          >
            Edit Profil
          </Link>
          <Link
            href="/admin/portfolio"
            className="px-4 py-2 bg-cyan-600/20 text-cyan-300 rounded-lg text-sm hover:bg-cyan-600/30 transition-colors"
          >
            Tambah Portofolio
          </Link>
          <Link
            href="/admin/messages"
            className="px-4 py-2 bg-amber-600/20 text-amber-300 rounded-lg text-sm hover:bg-amber-600/30 transition-colors"
          >
            Lihat Pesan
          </Link>
        </div>
      </div>
    </div>
  );
}
