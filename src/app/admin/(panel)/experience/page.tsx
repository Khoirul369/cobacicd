"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminFormField, {
  inputClass,
  textareaClass,
} from "@/components/admin/AdminFormField";
import DeleteButton from "@/components/admin/DeleteButton";
import { Plus, Save, X } from "lucide-react";
import type { Experience } from "@/lib/types";

const emptyExp = {
  company: "",
  position: "",
  description: "",
  start_date: "",
  end_date: "",
  is_current: false,
  sort_order: 0,
};

export default function ExperienceAdminPage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyExp);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase
      .from("experiences")
      .select("*")
      .order("sort_order", { ascending: true });
    if (data) setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: Experience) {
    setEditing(item.id);
    setForm({
      company: item.company,
      position: item.position,
      description: item.description,
      start_date: item.start_date,
      end_date: item.end_date || "",
      is_current: item.is_current,
      sort_order: item.sort_order,
    });
    setShowForm(true);
  }

  function startCreate() {
    setEditing(null);
    setForm({ ...emptyExp, sort_order: items.length + 1 });
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    const payload = {
      company: form.company,
      position: form.position,
      description: form.description,
      start_date: form.start_date,
      end_date: form.is_current ? null : form.end_date || null,
      is_current: form.is_current,
      sort_order: form.sort_order,
    };

    if (editing) {
      await supabase.from("experiences").update(payload).eq("id", editing);
    } else {
      await supabase.from("experiences").insert(payload);
    }

    setShowForm(false);
    setEditing(null);
    load();
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    await supabase.from("experiences").delete().eq("id", id);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Kelola Experience</h1>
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
              {editing ? "Edit Experience" : "Experience Baru"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <AdminFormField label="Perusahaan">
              <input
                className={inputClass}
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </AdminFormField>
            <AdminFormField label="Posisi">
              <input
                className={inputClass}
                required
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
              />
            </AdminFormField>
          </div>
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
          <div className="grid md:grid-cols-2 gap-4">
            <AdminFormField label="Tanggal Mulai">
              <input
                className={inputClass}
                type="date"
                required
                value={form.start_date}
                onChange={(e) =>
                  setForm({ ...form, start_date: e.target.value })
                }
              />
            </AdminFormField>
            <AdminFormField label="Tanggal Selesai">
              <input
                className={inputClass}
                type="date"
                disabled={form.is_current}
                value={form.end_date}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              />
            </AdminFormField>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={form.is_current}
              onChange={(e) =>
                setForm({ ...form, is_current: e.target.checked })
              }
              className="rounded"
            />
            Masih bekerja di sini
          </label>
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
              <h3 className="text-white font-medium">{item.position}</h3>
              <p className="text-violet-400 text-sm">{item.company}</p>
              <p className="text-slate-500 text-xs mt-1">
                {item.start_date} — {item.is_current ? "Sekarang" : item.end_date}
              </p>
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
          <p className="text-slate-500 text-center py-8">
            Belum ada experience.
          </p>
        )}
      </div>
    </div>
  );
}
