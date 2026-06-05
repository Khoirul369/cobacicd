import type { Profile } from "@/lib/types";

interface Props {
  profile: Profile | null;
}

export default function Footer({ profile }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm">
        <p>
          &copy; {year} {profile?.name || "Portfolio"}. Dibuat dengan Next.js &
          Supabase.
        </p>
      </div>
    </footer>
  );
}
