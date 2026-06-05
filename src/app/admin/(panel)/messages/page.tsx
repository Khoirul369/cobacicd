"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import DeleteButton from "@/components/admin/DeleteButton";
import { Mail, MailOpen } from "lucide-react";
import type { ContactMessage } from "@/lib/types";

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setMessages(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function markAsRead(id: string) {
    const supabase = createClient();
    await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", id);
    load();
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    await supabase.from("contact_messages").delete().eq("id", id);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Pesan Kontak</h1>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`bg-slate-900 border rounded-xl p-5 ${
              msg.is_read
                ? "border-slate-800"
                : "border-violet-500/30 bg-violet-500/5"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  {msg.is_read ? (
                    <MailOpen size={16} className="text-slate-500" />
                  ) : (
                    <Mail size={16} className="text-violet-400" />
                  )}
                  <h3 className="text-white font-medium">{msg.name}</h3>
                  {!msg.is_read && (
                    <span className="text-xs bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-full">
                      Baru
                    </span>
                  )}
                </div>
                <p className="text-slate-400 text-sm">{msg.email}</p>
              </div>
              <span className="text-xs text-slate-500">
                {new Date(msg.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            {msg.subject && (
              <p className="text-sm text-slate-300 font-medium mb-2">
                {msg.subject}
              </p>
            )}
            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
              {msg.message}
            </p>
            <div className="flex gap-2 mt-4">
              {!msg.is_read && (
                <button
                  onClick={() => markAsRead(msg.id)}
                  className="px-3 py-1.5 text-xs text-violet-300 hover:text-violet-200 bg-violet-500/10 rounded-lg"
                >
                  Tandai Dibaca
                </button>
              )}
              <DeleteButton onDelete={() => handleDelete(msg.id)} />
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-slate-500 text-center py-8">Belum ada pesan.</p>
        )}
      </div>
    </div>
  );
}
