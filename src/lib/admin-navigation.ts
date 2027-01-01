import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  Headset,
  ClipboardList,
  Star,
  UserCog,
  Globe,
  Image,
  Search,
  Plug,
  FolderKanban,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: ("SUPER_ADMIN" | "ADMIN" | "TEAM_MEMBER")[];
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

const managementRoles = ["SUPER_ADMIN", "ADMIN"] as const;

export const adminNavigation: AdminNavGroup[] = [
  {
    label: "MAIN MENU",
    items: [
      {
        label: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
        roles: ["SUPER_ADMIN", "ADMIN"],
      },
      {
        label: "Clients",
        href: "/admin/clients",
        icon: Users,
        roles: [...managementRoles],
      },
      {
        label: "Orders",
        href: "/admin/orders",
        icon: ShoppingCart,
        roles: [...managementRoles],
      },
      {
        label: "Products",
        href: "/admin/products",
        icon: Package,
        roles: [...managementRoles],
      },
      {
        label: "Reports",
        href: "/admin/reports",
        icon: BarChart3,
        roles: [...managementRoles],
      },
      {
        label: "Settings",
        href: "/admin/settings",
        icon: Settings,
        roles: [...managementRoles],
      },
    ],
  },
  {
    label: "BUSINESS MANAGEMENT",
    items: [
      {
        label: "Enquiries",
        href: "/admin/enquiries",
        icon: ClipboardList,
        roles: [...managementRoles],
      },
      {
        label: "Reviews",
        href: "/admin/reviews",
        icon: Star,
        roles: [...managementRoles],
      },
      {
        label: "Team",
        href: "/admin/team",
        icon: UserCog,
        roles: [...managementRoles],
      },
      {
        label: "Tasks",
        href: "/admin/tasks",
        icon: FolderKanban,
        roles: ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"],
      },
    ],
  },
  {
    label: "WEBSITE MANAGEMENT",
    items: [
      {
        label: "Website CMS",
        href: "/admin/cms",
        icon: Globe,
        roles: [...managementRoles],
      },
      {
        label: "Gallery",
        href: "/admin/gallery",
        icon: Image,
        roles: [...managementRoles],
      },
      {
        label: "SEO",
        href: "/admin/seo",
        icon: Search,
        roles: [...managementRoles],
      },
      {
        label: "Plugins",
        href: "/admin/plugins",
        icon: Plug,
        roles: [...managementRoles],
      },
      {
        label: "Files & Work",
        href: "/admin/files",
        icon: FolderKanban,
        roles: ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"],
      },
    ],
  },
  {
    label: "GENERAL",
    items: [
      {
        label: "Help & Support",
        href: "/admin/support",
        icon: Headset,
        roles: ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"],
      },
    ],
  },
];
