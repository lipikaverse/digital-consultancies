
"use client";

import { useState, FormEvent } from "react";

export default function AdminSetupPage() {
  const [setupSecret, setSetupSecret] = useState("");
  const [hardik, setHardik] = useState({
    name: "Hardik Bhalla",
    email: "",
    password: "",
  });
  const [lipika, setLipika] = useState({
    name: "Lipika Goswami",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch("/api/admin/setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          setupSecret,
          hardik,
          lipika,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Setup failed.");
      }

      setSuccess(true);
      setMessage("Both administrator accounts have been created successfully.");

      setSetupSecret("");
      setHardik((previous) => ({ ...previous, password: "" }));
      setLipika((previous) => ({ ...previous, password: "" }));
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#faf9f7] px-5 py-12 text-[#292638]">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#8170b0]">
            Digital Consultancies
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Initial Admin Setup
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Create the first two administrator accounts.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-3xl border border-[#e7e3ed] bg-white p-6 shadow-sm sm:p-9"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Setup Security Key
            </label>
            <input
              type="password"
              required
              minLength={32}
              autoComplete="off"
              value={setupSecret}
              onChange={(e) => setSetupSecret(e.target.value)}
              placeholder="Enter your SETUP_SECRET"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />
          </div>

          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold">Super Admin</h2>
              <p className="text-sm text-gray-500">Hardik Bhalla</p>
            </div>

            <input
              required
              value={hardik.name}
              onChange={(e) =>
                setHardik({ ...hardik, name: e.target.value })
              }
              placeholder="Full name"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />

            <input
              required
              type="email"
              value={hardik.email}
              onChange={(e) =>
                setHardik({ ...hardik, email: e.target.value })
              }
              placeholder="Hardik's email address"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />

            <input
              required
              type="password"
              minLength={12}
              maxLength={128}
              autoComplete="new-password"
              value={hardik.password}
              onChange={(e) =>
                setHardik({ ...hardik, password: e.target.value })
              }
              placeholder="Create a strong password (12+ characters)"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />
          </section>

          <div className="border-t border-gray-100" />

          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold">Admin</h2>
              <p className="text-sm text-gray-500">Lipika Goswami</p>
            </div>

            <input
              required
              value={lipika.name}
              onChange={(e) =>
                setLipika({ ...lipika, name: e.target.value })
              }
              placeholder="Full name"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />

            <input
              required
              type="email"
              value={lipika.email}
              onChange={(e) =>
                setLipika({ ...lipika, email: e.target.value })
              }
              placeholder="Your email address"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />

            <input
              required
              type="password"
              minLength={12}
              maxLength={128}
              autoComplete="new-password"
              value={lipika.password}
              onChange={(e) =>
                setLipika({ ...lipika, password: e.target.value })
              }
              placeholder="Create a strong password (12+ characters)"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#8170b0]"
            />
          </section>

          {message && (
            <div
              role="status"
              className={`rounded-xl p-4 text-sm ${
                success
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || success}
            className="w-full rounded-xl bg-[#8170b0] px-5 py-4 font-bold text-white transition hover:bg-[#65558f] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Creating Accounts..."
              : success
                ? "Accounts Created"
                : "Create Administrator Accounts"}
          </button>

          <p className="text-center text-xs text-gray-400">
            This is a one-time setup. Keep your passwords and security key private.
          </p>
        </form>
      </div>
    </main>
  );
}
