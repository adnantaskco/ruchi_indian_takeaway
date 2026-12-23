"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, KeyRound, ShieldCheck, Trash2, UserPlus } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import type { ServerUser, UserRole } from "@/lib/site-types";

export default function AdminUsersPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<ServerUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Create user state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("STAFF");

  // Change own password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const flash = (msg: string) => {
    setNotice(msg);
    setError("");
    window.setTimeout(() => setNotice(""), 2800);
  };

  const loadUsers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users", { cache: "no-store" });
      if (res.ok) {
        const d = (await res.json()) as { users: ServerUser[] };
        setUsers(d.users ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t0 = window.setTimeout(() => void loadUsers(), 0);
    return () => window.clearTimeout(t0);
  }, [loadUsers]);

  const handleCreateUser = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, password, role }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Unable to create user.");
      return;
    }
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    await loadUsers();
    flash("New account created!");
  };

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "password",
        currentPassword,
        newPassword,
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Unable to change password.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    flash("Your password has been updated!");
  };

  const changeRole = async (id: string, nextRole: UserRole) => {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "role", id, role: nextRole }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Unable to change role.");
      return;
    }
    await loadUsers();
    flash("Role updated!");
  };

  const deleteUser = async (u: ServerUser) => {
    if (!window.confirm(`Delete account "${u.email}"?`)) return;
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(u.id)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Unable to delete user.");
      return;
    }
    await loadUsers();
    flash("Account removed.");
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
          Security &amp; Roles
        </p>
        <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
          Staff &amp; Password Manager
        </h1>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-semibold text-ink flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-2xl bg-crimson/10 border border-crimson/35 px-4 py-3 text-xs font-semibold text-crimson">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Change own password */}
        <form
          onSubmit={handlePasswordChange}
          className="rounded-3xl bg-card border border-sand p-6 space-y-4"
        >
          <h2 className="font-serif text-2xl font-semibold text-ink flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-saffron-dark" />
            Change My Password
          </h2>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            placeholder="Current password"
            className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink"
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={8}
            placeholder="New password (min 8 characters)"
            className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink"
          />
          <button
            type="submit"
            className="rounded-full bg-obsidian text-cream px-6 py-2.5 text-xs font-semibold hover:bg-crimson cursor-pointer"
          >
            Update Password
          </button>
        </form>

        {/* Add Staff / Admin */}
        <form
          onSubmit={handleCreateUser}
          className="rounded-3xl bg-card border border-sand p-6 space-y-3"
        >
          <h2 className="font-serif text-2xl font-semibold text-ink flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-saffron-dark" />
            Add Staff / Admin Account
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Full Name"
              className="rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            >
              <option value="STAFF">Kitchen Staff</option>
              <option value="ADMIN">Admin</option>
              <option value="CUSTOMER">Customer</option>
            </select>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email Address"
            className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone (optional)"
              className="rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="Password (min 8 chars)"
              className="rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-saffron text-obsidian px-6 py-2.5 text-xs font-semibold hover:bg-saffron-light cursor-pointer"
          >
            Create Account
          </button>
        </form>
      </div>

      {/* Users List */}
      <section className="rounded-3xl bg-card border border-sand overflow-hidden">
        <div className="px-6 py-4 bg-subtle border-b border-sand flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-saffron-dark" />
          <h2 className="font-serif text-2xl font-semibold text-ink">
            All Accounts ({users.length})
          </h2>
        </div>

        {loading ? (
          <div className="h-32 animate-pulse" />
        ) : (
          <div className="divide-y divide-sand/70">
            {users.map((u) => {
              const isMe = u.id === currentUser?.id;
              return (
                <div
                  key={u.id}
                  className="px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">
                      {u.name}{" "}
                      {isMe && (
                        <span className="text-[10px] rounded-full bg-saffron/20 text-saffron-dark px-2 py-0.5 ml-1">
                          You
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted">{u.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={u.role}
                      disabled={isMe}
                      onChange={(e) =>
                        void changeRole(u.id, e.target.value as UserRole)
                      }
                      className="rounded-full border border-sand bg-ivory px-3 py-1 text-xs font-semibold text-ink disabled:opacity-60"
                    >
                      <option value="ADMIN">ADMIN</option>
                      <option value="STAFF">STAFF</option>
                      <option value="CUSTOMER">CUSTOMER</option>
                    </select>
                    {!isMe && (
                      <button
                        type="button"
                        onClick={() => void deleteUser(u)}
                        aria-label={`Delete ${u.email}`}
                        className="h-8 w-8 rounded-full border border-sand flex items-center justify-center text-muted hover:text-crimson cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
