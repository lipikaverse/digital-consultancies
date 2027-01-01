"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Plus, Search, RefreshCw, Pencil, Trash2, X, Save,
  AlertCircle, CheckCircle2, Database,
} from "lucide-react";

type Field = {
  key: string;
  label: string;
  type?: "text" | "email" | "number" | "textarea" | "select" | "checkbox" | "json";
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

type ResourceConfig = {
  title: string;
  description: string;
  singular: string;
  fields: Field[];
  columns: string[];
  statusKey?: string;
};

type RecordItem = Record<string, unknown> & { _id: string };

const configs: Record<string, ResourceConfig> = {
  clients: {
    title: "Clients",
    singular: "Client",
    description: "Manage your client relationships and business contact records.",
    columns: ["name", "company", "email", "phone", "status"],
    statusKey: "status",
    fields: [
      { key: "name", label: "Client name", required: true },
      { key: "email", label: "Email address", type: "email" },
      { key: "phone", label: "Phone number" },
      { key: "company", label: "Company" },
      { key: "address", label: "Address", type: "textarea" },
      { key: "notes", label: "Notes", type: "textarea" },
      { key: "status", label: "Status", type: "select", required: true, options: ["ACTIVE", "INACTIVE", "LEAD"] },
    ],
  },
  products: {
    title: "Products",
    singular: "Product",
    description: "Manage your product catalogue, prices, SKUs and stock.",
    columns: ["name", "sku", "category", "price", "stock", "status"],
    statusKey: "status",
    fields: [
      { key: "name", label: "Product name", required: true },
      { key: "sku", label: "SKU", required: true },
      { key: "category", label: "Category", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "price", label: "Price (₹)", type: "number", required: true },
      { key: "stock", label: "Stock quantity", type: "number", required: true },
      { key: "status", label: "Status", type: "select", required: true, options: ["ACTIVE", "INACTIVE", "OUT_OF_STOCK"] },
    ],
  },
  orders: {
    title: "Orders",
    singular: "Order",
    description: "Track order items, clients, payment status and fulfilment.",
    columns: ["orderNumber", "clientId", "total", "paymentStatus", "orderStatus"],
    statusKey: "orderStatus",
    fields: [
      { key: "orderNumber", label: "Order number", required: true },
      { key: "clientId", label: "Client record ID", required: true },
      { key: "items", label: "Order items (JSON)", type: "json", required: true, placeholder: '[{"productId":"PRODUCT_ID","name":"Product name","quantity":1,"unitPrice":100}]' },
      { key: "subtotal", label: "Subtotal (₹)", type: "number", required: true },
      { key: "tax", label: "Tax (₹)", type: "number" },
      { key: "total", label: "Total (₹)", type: "number", required: true },
      { key: "paymentStatus", label: "Payment status", type: "select", options: ["UNPAID", "PARTIAL", "PAID", "REFUNDED"] },
      { key: "orderStatus", label: "Order status", type: "select", options: ["PENDING", "CONFIRMED", "PROCESSING", "COMPLETED", "CANCELLED"] },
      { key: "notes", label: "Notes", type: "textarea" },
    ],
  },
  enquiries: {
    title: "Enquiries",
    singular: "Enquiry",
    description: "Track incoming customer enquiries and follow-up progress.",
    columns: ["name", "email", "phone", "service", "status"],
    statusKey: "status",
    fields: [
      { key: "name", label: "Customer name", required: true },
      { key: "email", label: "Email", type: "email" },
      { key: "phone", label: "Phone" },
      { key: "service", label: "Interested service", required: true },
      { key: "message", label: "Message", type: "textarea", required: true },
      { key: "status", label: "Status", type: "select", options: ["NEW", "CONTACTED", "IN_PROGRESS", "CONVERTED", "CLOSED"] },
      { key: "assignedTo", label: "Assigned team member ID" },
    ],
  },
  reviews: {
    title: "Reviews",
    singular: "Review",
    description: "Review customer feedback and control what is published.",
    columns: ["name", "rating", "message", "status"],
    statusKey: "status",
    fields: [
      { key: "name", label: "Customer name", required: true },
      { key: "rating", label: "Rating (1–5)", type: "number", required: true },
      { key: "message", label: "Review", type: "textarea", required: true },
      { key: "status", label: "Status", type: "select", options: ["PENDING", "APPROVED", "REJECTED"] },
      { key: "source", label: "Source" },
    ],
  },
  tasks: {
    title: "Tasks",
    singular: "Task",
    description: "Assign work, set deadlines and monitor team progress.",
    columns: ["title", "assignedTo", "priority", "dueDate", "status"],
    statusKey: "status",
    fields: [
      { key: "title", label: "Task title", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "assignedTo", label: "Assigned team member user ID", required: true },
      { key: "dueDate", label: "Due date", placeholder: "YYYY-MM-DD" },
      { key: "priority", label: "Priority", type: "select", options: ["LOW", "MEDIUM", "HIGH", "URGENT"] },
      { key: "status", label: "Status", type: "select", options: ["TODO", "IN_PROGRESS", "REVIEW", "COMPLETED"] },
    ],
  },
  cms: {
    title: "Website CMS",
    singular: "Content page",
    description: "Manage website content and publishing status.",
    columns: ["key", "title", "status"],
    statusKey: "status",
    fields: [
      { key: "key", label: "Content key", required: true },
      { key: "title", label: "Page title", required: true },
      { key: "content", label: "Page content", type: "textarea", required: true },
      { key: "status", label: "Publishing status", type: "select", options: ["DRAFT", "PUBLISHED"] },
    ],
  },
  gallery: {
    title: "Gallery",
    singular: "Gallery image",
    description: "Organise website gallery images and their descriptions.",
    columns: ["title", "category", "imageUrl"],
    fields: [
      { key: "title", label: "Image title", required: true },
      { key: "imageUrl", label: "Image URL", required: true },
      { key: "altText", label: "Alternative text" },
      { key: "category", label: "Category", required: true },
    ],
  },
  seo: {
    title: "SEO",
    singular: "SEO setting",
    description: "Manage search titles, descriptions and keywords for website pages.",
    columns: ["pagePath", "title", "description"],
    fields: [
      { key: "pagePath", label: "Page path", required: true, placeholder: "/services" },
      { key: "title", label: "SEO title", required: true },
      { key: "description", label: "Meta description", type: "textarea", required: true },
      { key: "keywords", label: "Keywords (JSON array)", type: "json", placeholder: '["keyword one","keyword two"]' },
    ],
  },
  plugins: {
    title: "Plugins",
    singular: "Plugin setting",
    description: "Configure integrations and website features.",
    columns: ["key", "enabled"],
    fields: [
      { key: "key", label: "Plugin key", required: true },
      { key: "enabled", label: "Enabled", type: "checkbox" },
      { key: "settings", label: "Settings (JSON object)", type: "json", placeholder: '{"number":"919625878336"}' },
    ],
  },
  files: {
    title: "Files & Work",
    singular: "File record",
    description: "Keep track of business files and assigned work resources.",
    columns: ["name", "category", "assignedTo", "url"],
    fields: [
      { key: "name", label: "File name", required: true },
      { key: "url", label: "File URL", required: true },
      { key: "category", label: "Category", required: true },
      { key: "assignedTo", label: "Assigned team member ID" },
      { key: "notes", label: "Notes", type: "textarea" },
    ],
  },
  support: {
    title: "Help & Support",
    singular: "Support ticket",
    description: "Manage internal support requests and their resolution.",
    columns: ["subject", "message", "status"],
    statusKey: "status",
    fields: [
      { key: "subject", label: "Subject", required: true },
      { key: "message", label: "Message", type: "textarea", required: true },
      { key: "status", label: "Status", type: "select", options: ["OPEN", "IN_PROGRESS", "RESOLVED"] },
    ],
  },
};

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  if (typeof value === "boolean") return value ? "Enabled" : "Disabled";
  return String(value);
}

function makeInitialValues(config: ResourceConfig) {
  const result: Record<string, unknown> = {};

  for (const field of config.fields) {
    if (field.type === "checkbox") result[field.key] = false;
    else if (field.type === "json") result[field.key] = field.key === "items" ? "[]" : field.key === "keywords" ? "[]" : "{}";
    else if (field.type === "select") result[field.key] = field.options?.[0] ?? "";
    else result[field.key] = "";
  }

  return result;
}

export default function ResourceManager({ resource, canDelete }: { resource: string; canDelete: boolean }) {
  const config = configs[resource];
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "25",
      });

      if (search.trim()) params.set("search", search.trim());
      if (status) params.set("status", status);

      const response = await fetch(`/api/admin/${resource}?${params.toString()}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load records.");
      }

      setRecords(result.data);
      setPages(result.pagination.pages || 1);
      setTotal(result.pagination.total || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load records.");
    } finally {
      setLoading(false);
    }
  }, [resource, page, search, status]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadRecords();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [loadRecords]);

  const statusOptions = config
    ? config.fields.find((item) => item.key === config.statusKey)?.options ?? []
    : [];

  if (!config) {
    return <div className="rm-error">Unknown management section.</div>;
  }

  function openCreate() {
    setEditingId(null);
    setValues(makeInitialValues(config));
    setError("");
    setNotice("");
    setModalOpen(true);
  }

  function openEdit(record: RecordItem) {
    const nextValues = makeInitialValues(config);

    for (const field of config.fields) {
      const value = record[field.key];

      if (field.type === "json") {
        nextValues[field.key] = JSON.stringify(value ?? (field.key === "settings" ? {} : []), null, 2);
      } else {
        nextValues[field.key] = value ?? nextValues[field.key];
      }
    }

    setEditingId(record._id);
    setValues(nextValues);
    setError("");
    setNotice("");
    setModalOpen(true);
  }

  function changeValue(key: string, value: unknown) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload: Record<string, unknown> = { ...values };

    try {
      for (const field of config.fields) {
        if (field.type === "json") {
          const raw = String(payload[field.key] ?? "");
          payload[field.key] = raw.trim() ? JSON.parse(raw) : (field.key === "settings" ? {} : []);
        }

        if (
          (field.type === "text" || !field.type || field.type === "email" || field.type === "textarea") &&
          payload[field.key] === ""
        ) {
          delete payload[field.key];
        }
      }

      const response = await fetch(
        editingId
          ? `/api/admin/${resource}/${editingId}`
          : `/api/admin/${resource}`,
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        const validation = result.errors?.fieldErrors
          ? Object.entries(result.errors.fieldErrors)
              .map(([key, messages]) => `${key}: ${(messages as string[]).join(", ")}`)
              .join(" | ")
          : "";

        throw new Error(validation || result.message || "Could not save record.");
      }

      setModalOpen(false);
      setNotice(editingId ? "Record updated successfully." : "Record created successfully.");
      await loadRecords();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save record.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(record: RecordItem) {
    if (!window.confirm(`Permanently delete this ${config.singular.toLowerCase()}? This action cannot be undone.`)) return;

    setError("");
    setNotice("");

    try {
      const response = await fetch(`/api/admin/${resource}/${record._id}`, {
        method: "DELETE",
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not delete record.");
      }

      setNotice("Record deleted successfully.");
      await loadRecords();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete record.");
    }
  }

  return (
    <div className="resource-manager">
      <div className="rm-heading">
        <div>
          <div className="rm-eyebrow">MANAGEMENT PORTAL</div>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>

        <div className="rm-heading-actions">
          <button className="rm-button rm-button-secondary" onClick={() => void loadRecords()} type="button">
            <RefreshCw size={16} /> Refresh
          </button>
          <button className="rm-button rm-button-primary" onClick={openCreate} type="button">
            <Plus size={17} /> Add {config.singular}
          </button>
        </div>
      </div>

      <div className="rm-summary">
        <div className="rm-summary-icon"><Database size={19} /></div>
        <div>
          <strong>{total.toLocaleString("en-IN")}</strong>
          <span>Total records in this section</span>
        </div>
      </div>

      {(error || notice) && (
        <div className={`rm-message ${error ? "rm-message-error" : "rm-message-success"}`}>
          {error ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
          <span>{error || notice}</span>
          <button type="button" onClick={() => { setError(""); setNotice(""); }} aria-label="Dismiss message">
            <X size={15} />
          </button>
        </div>
      )}

      <section className="rm-panel">
        <div className="rm-toolbar">
          <div className="rm-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder={`Search ${config.title.toLowerCase()}...`}
            />
          </div>

          {statusOptions.length > 0 && (
            <select
              value={status}
              onChange={(event) => { setStatus(event.target.value); setPage(1); }}
              aria-label="Filter by status"
              className="rm-filter"
            >
              <option value="">All statuses</option>
              {statusOptions.map((option) => (
                <option key={option} value={option}>{option.replaceAll("_", " ")}</option>
              ))}
            </select>
          )}
        </div>

        <div className="rm-table-wrap">
          <table className="rm-table">
            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th key={column}>{column.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())}</th>
                ))}
                <th className="rm-actions-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={config.columns.length + 1} className="rm-empty">Loading records...</td></tr>
              ) : records.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 1} className="rm-empty">
                    <Database size={25} />
                    <strong>No records found</strong>
                    <span>Records you add will appear here.</span>
                  </td>
                </tr>
              ) : records.map((record) => (
                <tr key={record._id}>
                  {config.columns.map((column) => {
                    const value = displayValue(record[column]);
                    const isStatus = column.toLowerCase().includes("status") || column === "priority";

                    return (
                      <td key={column}>
                        {isStatus ? (
                          <span className={`rm-tag rm-tag-${value.toLowerCase().replaceAll("_", "-")}`}>
                            {value.replaceAll("_", " ")}
                          </span>
                        ) : (
                          <span className="rm-cell" title={value}>{value}</span>
                        )}
                      </td>
                    );
                  })}
                  <td>
                    <div className="rm-row-actions">
                      <button type="button" title="Edit record" onClick={() => openEdit(record)}>
                        <Pencil size={15} />
                      </button>
                      {canDelete && (
                        <button type="button" title="Delete record" className="rm-delete" onClick={() => void deleteRecord(record)}>
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rm-pagination">
          <span>Page {page} of {pages}</span>
          <div>
            <button type="button" disabled={page <= 1 || loading} onClick={() => setPage((current) => current - 1)}>Previous</button>
            <button type="button" disabled={page >= pages || loading} onClick={() => setPage((current) => current + 1)}>Next</button>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div className="rm-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setModalOpen(false);
        }}>
          <section className="rm-modal" role="dialog" aria-modal="true" aria-labelledby="rm-modal-title">
            <div className="rm-modal-heading">
              <div>
                <span>{editingId ? "UPDATE RECORD" : "NEW RECORD"}</span>
                <h2 id="rm-modal-title">{editingId ? `Edit ${config.singular}` : `Add ${config.singular}`}</h2>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} disabled={saving} aria-label="Close">
                <X size={19} />
              </button>
            </div>

            <form onSubmit={submitForm}>
              <div className="rm-form-grid">
                {config.fields.map((field) => (
                  <label
                    key={field.key}
                    className={`rm-field ${field.type === "textarea" || field.type === "json" ? "rm-field-wide" : ""}`}
                  >
                    <span>{field.label}{field.required ? " *" : ""}</span>

                    {field.type === "textarea" || field.type === "json" ? (
                      <textarea
                        required={field.required}
                        rows={field.type === "json" ? 6 : 4}
                        value={String(values[field.key] ?? "")}
                        placeholder={field.placeholder}
                        onChange={(event) => changeValue(field.key, event.target.value)}
                      />
                    ) : field.type === "select" ? (
                      <select
                        required={field.required}
                        value={String(values[field.key] ?? "")}
                        onChange={(event) => changeValue(field.key, event.target.value)}
                      >
                        {field.options?.map((option) => (
                          <option value={option} key={option}>{option.replaceAll("_", " ")}</option>
                        ))}
                      </select>
                    ) : field.type === "checkbox" ? (
                      <input
                        type="checkbox"
                        checked={Boolean(values[field.key])}
                        onChange={(event) => changeValue(field.key, event.target.checked)}
                      />
                    ) : (
                      <input
                        type={field.type ?? "text"}
                        required={field.required}
                        min={field.type === "number" ? 0 : undefined}
                        value={String(values[field.key] ?? "")}
                        placeholder={field.placeholder}
                        onChange={(event) => changeValue(field.key, event.target.value)}
                      />
                    )}
                  </label>
                ))}
              </div>

              {error && <div className="rm-form-error">{error}</div>}

              <div className="rm-modal-footer">
                <button type="button" className="rm-button rm-button-secondary" disabled={saving} onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="rm-button rm-button-primary" disabled={saving}>
                  <Save size={16} /> {saving ? "Saving..." : editingId ? "Save changes" : "Create record"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
