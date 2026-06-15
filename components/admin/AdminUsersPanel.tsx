"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";

interface Profile {
  id: string;
  email: string;
  full_name?: string;
  role?: string;
  created_at: string;
}
interface Props {
  profiles: Profile[];
}

export function AdminUsersPanel({ profiles: initial }: Props) {
  const [profiles, setProfiles] = useState(initial);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"admin" | "owner">("owner");
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: inviteEmail, role: inviteRole }),
    });
    setLoading(false);
    if (res.ok) {
      const data = await res.json();
      setProfiles((p) => [...p, data.profile]);
      setInviteEmail("");
      setToast("Kullanıcı davet edildi");
    } else {
      const err = await res.json().catch(() => ({}));
      setToast(err.error ?? "Hata");
    }
  }

  async function handleRoleChange(id: string, role: "admin" | "owner" | "") {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, role: role || null }),
    });
    if (res.ok) setProfiles((p) => p.map((pr) => (pr.id === id ? { ...pr, role } : pr)));
  }

  return (
    <div className="flex max-w-2xl flex-col gap-8">
      {toast && <p className="text-clay text-sm">{toast}</p>}

      <div className="bg-bone border-sand/60 border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-sand/60 text-taupe border-b text-xs tracking-widest uppercase">
              <th className="px-4 py-3 text-left">E-posta</th>
              <th className="px-4 py-3 text-left">Ad</th>
              <th className="px-4 py-3 text-left">Rol</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((p) => (
              <tr key={p.id} className="border-sand/30 border-b">
                <td className="text-ink px-4 py-3">{p.email}</td>
                <td className="text-taupe px-4 py-3">{p.full_name ?? "—"}</td>
                <td className="px-4 py-3">
                  <select
                    value={p.role ?? ""}
                    onChange={(e) =>
                      handleRoleChange(p.id, e.target.value as "admin" | "owner" | "")
                    }
                    className="bg-bone border-sand focus:border-clay border px-2 py-1 text-xs focus:outline-none"
                  >
                    <option value="">— Rol Yok —</option>
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invite */}
      <form
        onSubmit={handleInvite}
        className="bg-bone border-sand/60 flex flex-col gap-3 border p-5"
      >
        <p className="text-taupe text-xs tracking-widest uppercase">Yeni Personel Davet Et</p>
        <div className="flex gap-3">
          <input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
            placeholder="E-posta"
            className="bg-bone border-sand focus:border-clay flex-1 border px-4 py-2 text-sm focus:outline-none"
          />
          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as "admin" | "owner")}
            className="bg-bone border-sand focus:border-clay border px-3 py-2 text-sm focus:outline-none"
          >
            <option value="owner">Owner</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 self-start px-5 py-2 text-xs tracking-widest uppercase transition-colors disabled:opacity-50"
        >
          <UserPlus size={13} /> Davet Et
        </button>
      </form>
    </div>
  );
}
