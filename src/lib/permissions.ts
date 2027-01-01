
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import clientPromise from "@/lib/mongodb";

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "TEAM_MEMBER";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
}

const validRoles: UserRole[] = [
  "SUPER_ADMIN",
  "ADMIN",
  "TEAM_MEMBER",
];

function getDashboardPath(role: UserRole) {
  switch (role) {
    case "SUPER_ADMIN":
      return "/admin/super";
    case "ADMIN":
      return "/admin/dashboard";
    case "TEAM_MEMBER":
      return "/team/dashboard";
  }
}

/**
 * Always verifies the session against the latest active MongoDB record.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await auth();

  const userId = session?.user?.id;

  if (!userId || !ObjectId.isValid(userId)) {
    return null;
  }

  const client = await clientPromise;
  const db = client.db("digital_consultancies");

  const user = await db.collection("admin_users").findOne(
    {
      _id: new ObjectId(userId),
      active: true,
    },
    {
      projection: {
        name: 1,
        email: 1,
        role: 1,
        active: 1,
      },
    }
  );

  if (
    !user ||
    typeof user.name !== "string" ||
    typeof user.email !== "string" ||
    !validRoles.includes(user.role)
  ) {
    return null;
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    active: true,
  };
}

/**
 * Requires a logged-in, active user.
 */
export async function requireAuth(): Promise<CurrentUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/admin/login");
  }

  return user;
}

/**
 * Requires one of the specified roles.
 */
export async function requireRole(
  allowedRoles: UserRole[]
): Promise<CurrentUser> {
  const user = await requireAuth();

  if (!allowedRoles.includes(user.role)) {
    redirect(getDashboardPath(user.role));
  }

  return user;
}

/**
 * Use this inside API route handlers.
 */
export async function requireApiRole(
  allowedRoles: UserRole[]
): Promise<
  | { user: CurrentUser; error: null }
  | { user: null; error: Response }
> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      user: null,
      error: Response.json(
        { success: false, message: "Unauthorized. Please log in." },
        { status: 401 }
      ),
    };
  }

  if (!allowedRoles.includes(user.role)) {
    return {
      user: null,
      error: Response.json(
        { success: false, message: "You do not have permission." },
        { status: 403 }
      ),
    };
  }

  return { user, error: null };
}

export function isSuperAdmin(user: CurrentUser) {
  return user.role === "SUPER_ADMIN";
}

export function canManageTeam(user: CurrentUser) {
  return user.role === "SUPER_ADMIN" || user.role === "ADMIN";
}

export function canManageSuperAdmin(user: CurrentUser) {
  return user.role === "SUPER_ADMIN";
}
