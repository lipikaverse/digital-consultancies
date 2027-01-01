"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, RefreshCw, Pencil, Trash2, X, Save, Users, ShieldCheck } from "lucide-react";

type TeamRole = "SUPER_ADMIN" | "ADMIN" | "TEAM_MEMBER";

type Member = {
  _id: string;
  name: string;
  email: string;
  role: TeamRole;
  active: boolean;
  createdAt?: string | Date;
  lastLogin?: string | Date | null;
};

type FormValues = {
  name: string;
  email: string;
  password: string;
  role: TeamRole;
};

const emptyForm: FormValues = {
  name: "",
  email: "",
  password: "",
  role: "TEAM_MEMBER",
};

function dateLabel(value?: string | Date | null) {
  if (!value) return "Never";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function TeamManager({
  currentUserId,
  currentRole,
}: {
  currentUserId: string;
  currentRole: TeamRole;
}) {
  const isSuperAdmin = currentRole === "SUPER_ADMIN";
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/team");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load team members.");
      }

      setMembers(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load team members.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchMembers() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/admin/team");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load team members.");
        }

        if (!cancelled) setMembers(result.data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unable to load team members.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void fetchMembers();

    return () => {
      cancelled = true;
    };
  }, []);

  function openCreate() {
    setEditing(null);
    setForm({
      ...emptyForm,
      role: isSuperAdmin ? "TEAM_MEMBER" : "TEAM_MEMBER",
    });
    setError("");
    setModal(true);
  }

  function openEdit(member: Member) {
    setEditing(member);
    setForm({
      name: member.name,
      email: member.email,
      password: "",
      role: member.role,
    });
    setError("");
    setModal(true);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const payload: Record<string, unknown> = {
        name: form.name.trim(),
        email: form.email.trim(),
      };

      if (form.password) payload.password = form.password;
      if (!editing || isSuperAdmin) payload.role = form.role;

      const response = await fetch(
        editing ? `/api/admin/team/${editing._id}` : "/api/admin/team",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save team account.");
      }

      setModal(false);
      setNotice(editing ? "Team account updated." : "Team account created.");
      await loadMembers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save team account.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(member: Member) {
    const nextActive = !member.active;
    const confirmed = window.confirm(
      `${nextActive ? "Activate" : "Deactivate"} ${member.name}'s account?`
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      const response = await fetch(`/api/admin/team/${member._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: nextActive }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update account status.");
      }

      setNotice(`${member.name}'s account is now ${nextActive ? "active" : "inactive"}.`);
      await loadMembers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update account status.");
    }
  }

  async function deleteMember(member: Member) {
    if (!window.confirm(`Permanently delete ${member.name}'s account? This cannot be undone.`)) return;

    setError("");
    setNotice("");

    try {
      const response = await fetch(`/api/admin/team/${member._id}`, { method: "DELETE" });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete account.");
      }

      setNotice("Team account deleted.");
      await loadMembers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete account.");
    }
  }

  return (
    <div className="tm-page">
      <header className="tm-heading">
        <div>
          <div className="tm-eyebrow">PEOPLE & ACCESS</div>
          <h1>Team Management</h1>
          <p>Create individual logins and manage your team&apos;s access.</p>
        </div>
        <div className="tm-actions">
          <button className="tm-btn tm-btn-light" type="button" onClick={() => void loadMembers()}>
            <RefreshCw size={16} /> Refresh
          </button>
          <button className="tm-btn tm-btn-primary" type="button" onClick={openCreate}>
            <Plus size={17} /> Add team member
          </button>
        </div>
      </header>

      {(error || notice) && (
        <div className={`tm-message ${error ? "tm-error" : "tm-success"}`}>
          {error || notice}
          <button type="button" onClick={() => { setError(""); setNotice(""); }} aria-label="Dismiss">
            <X size={15} />
          </button>
        </div>
      )}

      <div className="tm-summary">
        <div className="tm-summary-icon"><Users size={20} /></div>
        <div>
          <strong>{members.length}</strong>
          <span>Accounts visible to your role</span>
        </div>
        <div className="tm-summary-divider" />
        <div>
          <strong>{members.filter((member) => member.active).length}</strong>
          <span>Active accounts</span>
        </div>
      </div>

      <section className="tm-panel">
        <div className="tm-panel-heading">
          <div>
            <h2>Team accounts</h2>
            <p>Account access and recent login information.</p>
          </div>
          <span className="tm-secure"><ShieldCheck size={15} /> Protected access</span>
        </div>

        <div className="tm-table-wrap">
          <table className="tm-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="tm-empty">Loading team accounts...</td></tr>
              ) : members.length === 0 ? (
                <tr><td colSpan={5} className="tm-empty">No team accounts found.</td></tr>
              ) : members.map((member) => {
                const isSelf = member._id === currentUserId;
                const canEdit = isSuperAdmin || member.role === "TEAM_MEMBER";

                return (
                  <tr key={member._id}>
                    <td>
                      <div className="tm-person">
                        <div className="tm-avatar">
                          {member.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <strong>{member.name}{isSelf ? " (You)" : ""}</strong>
                          <span>{member.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`tm-role tm-role-${member.role.toLowerCase().replaceAll("_", "-")}`}>
                        {member.role.replaceAll("_", " ")}
                      </span>
                    </td>
                    <td>
                      <span className={`tm-status ${member.active ? "tm-status-active" : "tm-status-inactive"}`}>
                        {member.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>{dateLabel(member.lastLogin)}</td>
                    <td>
                      <div className="tm-row-actions">
                        {canEdit && !isSelf && (
                          <>
                            <button type="button" title="Edit account" onClick={() => openEdit(member)}>
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              title={member.active ? "Deactivate account" : "Activate account"}
                              onClick={() => void toggleActive(member)}
                            >
                              {member.active ? "Disable" : "Enable"}
                            </button>
                          </>
                        )}
                        {isSuperAdmin && !isSelf && (
                          <button
                            type="button"
                            className="tm-delete"
                            title="Delete account"
                            onClick={() => void deleteMember(member)}
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="tm-note">
        Admin accounts can manage Team Members only. Super Admin access is protected and can only be managed by the Super Admin.
        Team accounts use the same secure login page as administrators.
      </div>

      {modal && (
        <div className="tm-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setModal(false);
        }}>
          <section className="tm-modal" role="dialog" aria-modal="true" aria-labelledby="tm-modal-title">
            <div className="tm-modal-head">
              <div>
                <span>{editing ? "UPDATE ACCOUNT" : "NEW ACCOUNT"}</span>
                <h2 id="tm-modal-title">{editing ? "Edit team member" : "Create team account"}</h2>
              </div>
              <button type="button" onClick={() => setModal(false)} disabled={saving} aria-label="Close">
                <X size={19} />
              </button>
            </div>

            <form onSubmit={submit}>
              <div className="tm-form">
                <label>
                  Full name *
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Enter full name"
                  />
                </label>

                <label>
                  Email address *
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    placeholder="name@example.com"
                  />
                </label>

                <label>
                  {editing ? "New password (optional)" : "Temporary password *"}
                  <input
                    required={!editing}
                    minLength={8}
                    type="password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                    placeholder={editing ? "Leave blank to keep current password" : "At least 8 characters"}
                  />
                </label>

                {isSuperAdmin && (
                  <label>
                    Account role
                    <select
                      value={form.role}
                      onChange={(event) => setForm({ ...form, role: event.target.value as TeamRole })}
                    >
                      <option value="TEAM_MEMBER">Team Member</option>
                      <option value="ADMIN">Admin</option>
                      <option value="SUPER_ADMIN">Super Admin</option>
                    </select>
                  </label>
                )}

                {!isSuperAdmin && (
                  <div className="tm-role-fixed">
                    Account role: <strong>Team Member</strong>
                  </div>
                )}
              </div>

              {error && <div className="tm-form-error">{error}</div>}

              <div className="tm-modal-footer">
                <button type="button" className="tm-btn tm-btn-light" onClick={() => setModal(false)} disabled={saving}>
                  Cancel
                </button>
                <button type="submit" className="tm-btn tm-btn-primary" disabled={saving}>
                  <Save size={16} /> {saving ? "Saving..." : editing ? "Save changes" : "Create account"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
