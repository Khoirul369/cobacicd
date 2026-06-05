import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PortfolioSection from "@/components/landing/PortfolioSection";
import ExperienceSection from "@/components/landing/ExperienceSection";
import SkillsSection from "@/components/landing/SkillsSection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";
import SetupRequired from "@/components/SetupRequired";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

export default async function Home() {
  if (!getSupabaseEnv()) {
    return <SetupRequired />;
  }

  const supabase = await createClient();

  const [
    { data: profile },
    { data: portfolio },
    { data: experiences },
    { data: skills },
    { data: socialLinks },
  ] = await Promise.all([
    supabase.from("profile").select("*").single(),
    supabase
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("experiences")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase.from("skills").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("social_links")
      .select("*")
      .order("sort_order", { ascending: true }),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection
          profile={profile}
          socialLinks={socialLinks ?? []}
        />
        <PortfolioSection items={portfolio ?? []} />
        <ExperienceSection experiences={experiences ?? []} />
        <SkillsSection skills={skills ?? []} />
        <ContactSection />
      </main>
      <Footer profile={profile} />
    </>
  );
}
