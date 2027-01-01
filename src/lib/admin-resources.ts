import { z } from "zod";
import type { UserRole } from "@/lib/permissions";

const text = (max = 5000) => z.string().trim().max(max);
const optionalText = (max = 5000) => text(max).optional();
const management: UserRole[] = ["SUPER_ADMIN", "ADMIN"];
const everyone: UserRole[] = ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"];

const schemas = {
  clients: z.object({
    name: text(120).min(2),
    email: z.union([z.string().email(), z.literal("")]).optional(),
    phone: optionalText(40),
    company: optionalText(160),
    address: optionalText(1000),
    notes: optionalText(3000),
    status: z.enum(["ACTIVE", "INACTIVE", "LEAD"]).default("ACTIVE"),
  }),

  products: z.object({
    name: text(160).min(2),
    sku: text(80).min(1),
    category: text(100).min(1),
    description: optionalText(3000),
    price: z.coerce.number().min(0),
    stock: z.coerce.number().int().min(0).default(0),
    status: z.enum(["ACTIVE", "INACTIVE", "OUT_OF_STOCK"]).default("ACTIVE"),
  }),

  orders: z.object({
    orderNumber: text(80).min(1),
    clientId: text(100).min(1),
    items: z.array(z.object({
      productId: text(100).min(1),
      name: text(160).min(1),
      quantity: z.coerce.number().int().min(1),
      unitPrice: z.coerce.number().min(0),
    })).min(1),
    subtotal: z.coerce.number().min(0),
    tax: z.coerce.number().min(0).default(0),
    total: z.coerce.number().min(0),
    paymentStatus: z.enum(["UNPAID", "PARTIAL", "PAID", "REFUNDED"]).default("UNPAID"),
    orderStatus: z.enum(["PENDING", "CONFIRMED", "PROCESSING", "COMPLETED", "CANCELLED"]).default("PENDING"),
    notes: optionalText(3000),
  }),

  enquiries: z.object({
    name: text(120).min(2),
    email: z.union([z.string().email(), z.literal("")]).optional(),
    phone: optionalText(40),
    service: text(160).min(1),
    message: text(5000).min(1),
    status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "CONVERTED", "CLOSED"]).default("NEW"),
    assignedTo: optionalText(100),
  }),

  reviews: z.object({
    name: text(120).min(2),
    rating: z.coerce.number().int().min(1).max(5),
    message: text(3000).min(1),
    status: z.enum(["PENDING", "APPROVED", "REJECTED"]).default("PENDING"),
    source: optionalText(100),
  }),

  tasks: z.object({
    title: text(180).min(2),
    description: optionalText(3000),
    assignedTo: text(100).min(1),
    dueDate: optionalText(40),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
    status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "COMPLETED"]).default("TODO"),
  }),

  cms: z.object({
    key: text(120).min(1),
    title: text(180).min(1),
    content: text(20000),
    status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  }),

  gallery: z.object({
    title: text(180).min(1),
    imageUrl: z.string().url(),
    altText: optionalText(300),
    category: text(100).min(1),
  }),

  seo: z.object({
    pagePath: text(300).min(1),
    title: text(180).min(1),
    description: text(500),
    keywords: z.array(text(80)).default([]),
  }),

  plugins: z.object({
    key: text(100).min(1),
    enabled: z.boolean().default(false),
    settings: z.record(z.string(), z.unknown()).default({}),
  }),

  files: z.object({
    name: text(180).min(1),
    url: z.string().url(),
    category: text(100).min(1),
    assignedTo: optionalText(100),
    notes: optionalText(2000),
  }),

  support: z.object({
    subject: text(180).min(3),
    message: text(5000).min(1),
    status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED"]).default("OPEN"),
  }),
};

export type AdminResource = keyof typeof schemas;

export const resourceConfig: Record<
  AdminResource,
  {
    collection: string;
    roles: UserRole[];
    searchFields: string[];
    schema: (typeof schemas)[AdminResource];
  }
> = {
  clients: {
    collection: "clients",
    roles: management,
    searchFields: ["name", "email", "company", "phone"],
    schema: schemas.clients,
  },
  products: {
    collection: "products",
    roles: management,
    searchFields: ["name", "sku", "category"],
    schema: schemas.products,
  },
  orders: {
    collection: "orders",
    roles: management,
    searchFields: ["orderNumber", "clientId"],
    schema: schemas.orders,
  },
  enquiries: {
    collection: "enquiries",
    roles: management,
    searchFields: ["name", "email", "phone", "service", "message"],
    schema: schemas.enquiries,
  },
  reviews: {
    collection: "reviews",
    roles: management,
    searchFields: ["name", "message", "source"],
    schema: schemas.reviews,
  },
  tasks: {
    collection: "tasks",
    roles: everyone,
    searchFields: ["title", "description", "assignedTo"],
    schema: schemas.tasks,
  },
  cms: {
    collection: "cms_pages",
    roles: management,
    searchFields: ["key", "title", "content"],
    schema: schemas.cms,
  },
  gallery: {
    collection: "gallery_images",
    roles: management,
    searchFields: ["title", "category", "altText"],
    schema: schemas.gallery,
  },
  seo: {
    collection: "seo_settings",
    roles: management,
    searchFields: ["pagePath", "title", "description"],
    schema: schemas.seo,
  },
  plugins: {
    collection: "plugin_settings",
    roles: management,
    searchFields: ["key"],
    schema: schemas.plugins,
  },
  files: {
    collection: "file_records",
    roles: everyone,
    searchFields: ["name", "category", "assignedTo", "notes"],
    schema: schemas.files,
  },
  support: {
    collection: "support_tickets",
    roles: everyone,
    searchFields: ["subject", "message"],
    schema: schemas.support,
  },
};

export function getAdminResource(value: string): AdminResource | null {
  return Object.prototype.hasOwnProperty.call(resourceConfig, value)
    ? value as AdminResource
    : null;
}
