"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminFormField, {
  inputClass,
  textareaClass,
} from "@/components/admin/AdminFormField";
import DeleteButton from "@/components/admin/DeleteButton";
import { Plus, Save, X } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";

const emptyItem = {
  title: "",
  description: "",
  image_url: "",
  project_url: "",
  github_url: "",
  tech_stack: "",
  sort_order: 0,
  is_featured: false,
};

export default function PortfolioAdminPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyItem);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true });
    if (data) setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: PortfolioItem) {
    setEditing(item.id);
    setForm({
      title: item.title,
      description: item.description,
      image_url: item.image_url || "",
      project_url: item.project_url || "",
      github_url: item.github_url || "",
      tech_stack: item.tech_stack.join(", "),
      sort_order: item.sort_order,
      is_featured: item.is_featured,
    });
    setShowForm(true);
  }

  function startCreate() {
    setEditing(null);
    setForm({ ...emptyItem, sort_order: items.length + 1 });
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    const payload = {
      title: form.title,
      description: form.description,
      image_url: form.image_url || null,
      project_url: form.project_url || null,
      github_url: form.github_url || null,
      tech_stack: form.tech_stack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      sort_order: form.sort_order,
      is_featured: form.is_featured,
    };

    if (editing) {
      await supabase.from("portfolio_items").update(payload).eq("id", editing);
    } else {
      await supabase.from("portfolio_items").insert(payload);
    }

    setShowForm(false);
    setEditing(null);
    load();
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    await supabase.from("portfolio_items").delete().eq("id", id);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Kelola Portofolio</h1>
        <button
          onClick={startCreate}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg text-sm hover:bg-violet-500"
        >
          <Plus size={16} /> Tambah
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              {editing ? "Edit Proyek" : "Proyek Baru"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
          <AdminFormField label="Judul">
            <input
              className={inputClass}
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </AdminFormField>
          <AdminFormField label="Deskripsi">
            <textarea
              className={textareaClass}
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </AdminFormField>
          <AdminFormField label="Tech Stack (pisahkan dengan koma)">
            <input
              className={inputClass}
              placeholder="Next.js, React, Supabase"
              value={form.tech_stack}
              onChange={(e) =>
                setForm({ ...form, tech_stack: e.target.value })
              }
            />
          </AdminFormField>
          <div className="grid md:grid-cols-2 gap-4">
            <AdminFormField label="Project URL">
              <input
                className={inputClass}
                value={form.project_url}
                onChange={(e) =>
                  setForm({ ...form, project_url: e.target.value })
                }
              />
            </AdminFormField>
            <AdminFormField label="GitHub URL">
              <input
                className={inputClass}
                value={form.github_url}
                onChange={(e) =>
                  setForm({ ...form, github_url: e.target.value })
                }
              />
            </AdminFormField>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) =>
                  setForm({ ...form, is_featured: e.target.checked })
                }
                className="rounded"
              />
              Featured
            </label>
            <AdminFormField label="Urutan">
              <input
                className={inputClass}
                type="number"
                value={form.sort_order}
                onChange={(e) =>
                  setForm({ ...form, sort_order: parseInt(e.target.value) })
                }
              />
            </AdminFormField>
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg text-sm"
          >
            <Save size={16} /> Simpan
          </button>
        </form>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between"
          >
            <div>
              <h3 className="text-white font-medium">{item.title}</h3>
              <p className="text-slate-400 text-sm line-clamp-1">
                {item.description}
              </p>
              <div className="flex gap-2 mt-1">
                {item.tech_stack.map((t) => (
                  <span
                    key={t}
                    className="text-xs text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => startEdit(item)}
                className="px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 rounded-lg"
              >
                Edit
              </button>
              <DeleteButton onDelete={() => handleDelete(item.id)} />
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-slate-500 text-center py-8">Belum ada proyek.</p>
        )}
      </div>
    </div>
  );
}
