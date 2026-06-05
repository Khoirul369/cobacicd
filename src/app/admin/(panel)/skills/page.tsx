"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminFormField, { inputClass } from "@/components/admin/AdminFormField";
import DeleteButton from "@/components/admin/DeleteButton";
import { Plus, Save, X } from "lucide-react";
import type { Skill } from "@/lib/types";

const emptySkill = {
  name: "",
  category: "General",
  proficiency: 80,
  sort_order: 0,
};

export default function SkillsAdminPage() {
  const [items, setItems] = useState<Skill[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptySkill);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true });
    if (data) setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: Skill) {
    setEditing(item.id);
    setForm({
      name: item.name,
      category: item.category,
      proficiency: item.proficiency,
      sort_order: item.sort_order,
    });
    setShowForm(true);
  }

  function startCreate() {
    setEditing(null);
    setForm({ ...emptySkill, sort_order: items.length + 1 });
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    const payload = { ...form };

    if (editing) {
      await supabase.from("skills").update(payload).eq("id", editing);
    } else {
      await supabase.from("skills").insert(payload);
    }

    setShowForm(false);
    setEditing(null);
    load();
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    await supabase.from("skills").delete().eq("id", id);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Kelola Skill</h1>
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
              {editing ? "Edit Skill" : "Skill Baru"}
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
            <AdminFormField label="Nama Skill">
              <input
                className={inputClass}
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </AdminFormField>
            <AdminFormField label="Kategori">
              <input
                className={inputClass}
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              />
            </AdminFormField>
          </div>
          <AdminFormField label={`Proficiency: ${form.proficiency}%`}>
            <input
              type="range"
              min={0}
              max={100}
              value={form.proficiency}
              onChange={(e) =>
                setForm({ ...form, proficiency: parseInt(e.target.value) })
              }
              className="w-full"
            />
          </AdminFormField>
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
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="text-white font-medium">{item.name}</h3>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded">
                  {item.category}
                </span>
              </div>
              <div className="mt-2 h-1.5 bg-slate-800 rounded-full max-w-xs">
                <div
                  className="h-full bg-violet-500 rounded-full"
                  style={{ width: `${item.proficiency}%` }}
                />
              </div>
            </div>
            <div className="flex gap-2 shrink-0 ml-4">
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
          <p className="text-slate-500 text-center py-8">Belum ada skill.</p>
        )}
      </div>
    </div>
  );
}
