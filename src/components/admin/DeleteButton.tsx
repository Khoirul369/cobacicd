"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

interface Props {
  onDelete: () => Promise<void>;
  label?: string;
}

export default function DeleteButton({ onDelete, label = "Hapus" }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!confirm("Yakin ingin menghapus item ini?")) return;
    setLoading(true);
    try {
      await onDelete();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="flex items-center gap-1 px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
    >
      <Trash2 size={14} />
      {loading ? "..." : label}
    </button>
  );
}
