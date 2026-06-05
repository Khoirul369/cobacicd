"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminFormField, {
  inputClass,
  textareaClass,
} from "@/components/admin/AdminFormField";
import { Save, CheckCircle, AlertCircle } from "lucide-react";
import type { Profile, SocialLink } from "@/lib/types";

export default function ProfileAdminPage() {
  const [profile, setProfile] = useState<Partial<Profile>>({});
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const [{ data: p }, { data: links }] = await Promise.all([
        supabase.from("profile").select("*").single(),
        supabase
          .from("social_links")
          .select("*")
          .order("sort_order", { ascending: true }),
      ]);
      if (p) setProfile(p);
      if (links) setSocialLinks(links);
    }
    load();
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const supabase = createClient();

    const { error } = await supabase
      .from("profile")
      .update({
        name: profile.name,
        title: profile.title,
        bio: profile.bio,
        email: profile.email,
        phone: profile.phone,
        location: profile.location,
        avatar_url: profile.avatar_url,
        resume_url: profile.resume_url,
        updated_at: new Date().toISOString(),
      })
      .eq("id", profile.id);

    if (error) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setTimeout(() => setStatus("idle"), 3000);
  }

  async function addSocialLink() {
    const supabase = createClient();
    const { data } = await supabase
      .from("social_links")
      .insert({ platform: "Platform", url: "https://", sort_order: socialLinks.length + 1 })
      .select()
      .single();
    if (data) setSocialLinks([...socialLinks, data]);
  }

  async function updateSocialLink(id: string, field: string, value: string) {
    const supabase = createClient();
    await supabase.from("social_links").update({ [field]: value }).eq("id", id);
    setSocialLinks(
      socialLinks.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  }

  async function deleteSocialLink(id: string) {
    const supabase = createClient();
    await supabase.from("social_links").delete().eq("id", id);
    setSocialLinks(socialLinks.filter((l) => l.id !== id));
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Edit Profil</h1>

      <form onSubmit={handleSave} className="max-w-2xl space-y-5">
        <AdminFormField label="Nama">
          <input
            className={inputClass}
            value={profile.name || ""}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
        </AdminFormField>
        <AdminFormField label="Jabatan / Title">
          <input
            className={inputClass}
            value={profile.title || ""}
            onChange={(e) => setProfile({ ...profile, title: e.target.value })}
          />
        </AdminFormField>
        <AdminFormField label="Bio">
          <textarea
            className={textareaClass}
            rows={4}
            value={profile.bio || ""}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          />
        </AdminFormField>
        <div className="grid md:grid-cols-2 gap-5">
          <AdminFormField label="Email">
            <input
              className={inputClass}
              type="email"
              value={profile.email || ""}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
          </AdminFormField>
          <AdminFormField label="Telepon">
            <input
              className={inputClass}
              value={profile.phone || ""}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
          </AdminFormField>
        </div>
        <AdminFormField label="Lokasi">
          <input
            className={inputClass}
            value={profile.location || ""}
            onChange={(e) =>
              setProfile({ ...profile, location: e.target.value })
            }
          />
        </AdminFormField>

        <div className="border-t border-slate-800 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Social Links</h2>
            <button
              type="button"
              onClick={addSocialLink}
              className="text-sm text-violet-400 hover:text-violet-300"
            >
              + Tambah Link
            </button>
          </div>
          {socialLinks.map((link) => (
            <div key={link.id} className="flex gap-3 mb-3">
              <input
                className={inputClass}
                placeholder="Platform"
                value={link.platform}
                onChange={(e) =>
                  updateSocialLink(link.id, "platform", e.target.value)
                }
              />
              <input
                className={inputClass}
                placeholder="URL"
                value={link.url}
                onChange={(e) =>
                  updateSocialLink(link.id, "url", e.target.value)
                }
              />
              <button
                type="button"
                onClick={() => deleteSocialLink(link.id)}
                className="px-3 text-red-400 hover:text-red-300 text-sm shrink-0"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>

        {status === "success" && (
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <CheckCircle size={16} /> Berhasil disimpan!
          </div>
        )}
        {status === "error" && (
          <div className="flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle size={16} /> Gagal menyimpan.
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center gap-2 px-6 py-2.5 bg-violet-600 text-white rounded-lg text-sm hover:bg-violet-500 transition-colors disabled:opacity-50"
        >
          <Save size={16} />
          {status === "loading" ? "Menyimpan..." : "Simpan Profil"}
        </button>
      </form>
    </div>
  );
}
