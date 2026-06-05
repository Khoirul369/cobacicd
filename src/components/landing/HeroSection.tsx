import { ArrowDown, Mail, MapPin, Phone } from "lucide-react";
import type { Profile, SocialLink } from "@/lib/types";

interface Props {
  profile: Profile | null;
  socialLinks: SocialLink[];
}

export default function HeroSection({ profile, socialLinks }: Props) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950/30 via-slate-950 to-cyan-950/20" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 p-1 mb-6">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-4xl font-bold text-violet-400">
              {profile?.name?.charAt(0) || "?"}
            </div>
          </div>
        </div>

        <p className="text-violet-400 font-medium mb-2 tracking-wider uppercase text-sm">
          Halo, saya
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          {profile?.name || "Nama Anda"}
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-400 mb-6">
          {profile?.title || "Full Stack Developer"}
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          {profile?.bio || "Deskripsi singkat tentang diri Anda."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm text-slate-400">
          {profile?.email && (
            <span className="flex items-center gap-2">
              <Mail size={16} className="text-violet-400" />
              {profile.email}
            </span>
          )}
          {profile?.phone && (
            <span className="flex items-center gap-2">
              <Phone size={16} className="text-violet-400" />
              {profile.phone}
            </span>
          )}
          {profile?.location && (
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-violet-400" />
              {profile.location}
            </span>
          )}
        </div>

        {socialLinks.length > 0 && (
          <div className="flex items-center justify-center gap-4 mb-12">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-slate-700 text-slate-300 hover:border-violet-500 hover:text-violet-400 transition-all text-sm"
              >
                {link.platform}
              </a>
            ))}
          </div>
        )}

        <div className="flex items-center justify-center gap-4">
          <a
            href="#portofolio"
            className="px-8 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-full text-white font-medium hover:opacity-90 transition-opacity"
          >
            Lihat Portofolio
          </a>
          <a
            href="#kontak"
            className="px-8 py-3 border border-slate-600 rounded-full text-slate-300 hover:border-violet-500 hover:text-white transition-all"
          >
            Hubungi Saya
          </a>
        </div>

        <a
          href="#portofolio"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 hover:text-violet-400 transition-colors animate-bounce"
        >
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  );
}
