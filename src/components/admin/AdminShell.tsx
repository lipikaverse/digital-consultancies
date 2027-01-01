"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Menu,
  X,
  LogOut,
  Search,
  Bell,
  ExternalLink,
  ChevronRight,
  Command,
} from "lucide-react";
import type { CurrentUser } from "@/lib/permissions";
import { adminNavigation } from "@/lib/admin-navigation";
import "./admin-shell.css";

interface AdminShellProps {
  user: CurrentUser;
  children: React.ReactNode;
}

function getRoleLabel(role: CurrentUser["role"]) {
  switch (role) {
    case "SUPER_ADMIN":
      return "Super Administrator";
    case "ADMIN":
      return "Administrator";
    case "TEAM_MEMBER":
      return "Team Member";
    default:
      return "User";
  }
}

export default function AdminShell({ user, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const visibleItems = useMemo(
    () =>
      adminNavigation.flatMap((group) =>
        group.items.filter((item) => item.roles.includes(user.role))
      ),
    [user.role]
  );

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];

    return visibleItems
      .filter((item) => item.label.toLowerCase().includes(query))
      .slice(0, 6);
  }, [search, visibleItems]);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);

    try {
      await signOut({ redirect: false });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="admin-workspace">
      <aside className={`admin-sidebar ${mobileOpen ? "open" : ""}`}>
        <Link
          href={user.role === "TEAM_MEMBER" ? "/team/dashboard" : "/admin/dashboard"}
          className="admin-brand"
          onClick={() => setMobileOpen(false)}
        >
          <div className="admin-brand-mark">
            <span>D</span>
            <i />
          </div>
          <div className="admin-brand-copy">
            <div className="admin-brand-name">Digital Consultancies</div>
            <div className="admin-brand-caption">Management Suite</div>
          </div>
        </Link>

        <div className="admin-sidebar-workspace">
          <span className="admin-workspace-dot" />
          <span>Workspace</span>
          <span className="admin-workspace-status">LIVE</span>
        </div>

        <nav className="admin-nav" aria-label="Main navigation">
          {adminNavigation.map((group) => {
            const items = group.items.filter((item) =>
              item.roles.includes(user.role)
            );

            if (!items.length) return null;

            return (
              <div className="admin-nav-group" key={group.label}>
                <p className="admin-nav-heading">{group.label}</p>

                {items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/admin/dashboard" &&
                      pathname.startsWith(`${item.href}/`));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`admin-nav-link ${active ? "active" : ""}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="admin-nav-icon">
                        <Icon size={18} strokeWidth={1.85} />
                      </span>
                      <span className="admin-nav-label">{item.label}</span>
                      {active && <span className="admin-nav-active-dot" />}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-user">
            <div className="admin-user-avatar">{initials}</div>
            <div className="admin-user-details">
              <div className="admin-user-name">{user.name}</div>
              <div className="admin-user-role">{getRoleLabel(user.role)}</div>
            </div>
            <button
              type="button"
              className="admin-user-logout"
              onClick={handleLogout}
              disabled={loggingOut}
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut size={16} />
            </button>
          </div>
          <div className="admin-sidebar-footer">
            <span>Digital Consultancies</span>
            <span>© 2027</span>
          </div>
        </div>
      </aside>

      <button
        type="button"
        aria-label="Close navigation"
        className={`admin-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="admin-breadcrumb">
              <span>Digital Consultancies</span>
              <ChevronRight size={13} />
              <strong>
                {visibleItems.find((item) => item.href === pathname)?.label ??
                  (user.role === "TEAM_MEMBER" ? "Team Workspace" : "Workspace")}
              </strong>
            </div>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-search-wrap">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search workspace..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setSearch("");
                    setSearchOpen(false);
                  }
                  if (event.key === "Enter" && searchResults[0]) {
                    router.push(searchResults[0].href);
                    setSearch("");
                    setSearchOpen(false);
                  }
                }}
                aria-label="Search workspace navigation"
              />
              <kbd><Command size={11} /> K</kbd>

              {searchOpen && search.trim() && (
                <div className="admin-search-results">
                  {searchResults.length ? (
                    searchResults.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          href={item.href}
                          key={item.href}
                          onClick={() => {
                            setSearch("");
                            setSearchOpen(false);
                          }}
                        >
                          <Icon size={16} />
                          <span>{item.label}</span>
                          <ChevronRight size={14} />
                        </Link>
                      );
                    })
                  ) : (
                    <p>No matching workspace pages.</p>
                  )}
                </div>
              )}
            </div>

            {searchOpen && (
              <button
                className="admin-search-dismiss"
                aria-label="Close search results"
                onClick={() => setSearchOpen(false)}
              />
            )}

            <Link
              href="/"
              target="_blank"
              className="admin-view-site"
              title="Open public website"
            >
              <ExternalLink size={15} />
              <span>View Website</span>
            </Link>

            <Link
              href="/admin/enquiries"
              className="admin-notification"
              aria-label="Open enquiries"
              title="View enquiries"
            >
              <Bell size={18} />
            </Link>

            <div className="admin-topbar-avatar" title={user.name}>
              {initials}
            </div>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}