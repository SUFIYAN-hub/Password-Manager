import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid";

export default function Manager() {
  // refs
  const passwordRef = useRef(null);

  // form state
  const [form, setForm] = useState({ site: "", username: "", password: "", id: null });
  const [passwords, setPasswords] = useState([]);
  const [showPasswordInput, setShowPasswordInput] = useState(false);

  // load on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("passwords");
      if (raw) setPasswords(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to parse passwords from localStorage", e);
    }
  }, []);

  // helpers
  const persist = (arr) => {
    setPasswords(arr);
    localStorage.setItem("passwords", JSON.stringify(arr));
  };

  const notify = (msg) => toast(msg, { position: "top-right", autoClose: 2500 });

  const handleChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const clearForm = () => setForm({ site: "", username: "", password: "", id: null });

  const savePassword = () => {
    // basic validation
    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      notify("Please fill all fields");
      return;
    }

    if (form.id) {
      // update
      const updated = passwords.map((p) => (p.id === form.id ? { ...form } : p));
      persist(updated);
      notify("Password updated");
    } else {
      // create
      const entry = { ...form, id: uuidv4(), createdAt: new Date().toISOString() };
      const newArr = [entry, ...passwords];
      persist(newArr);
      notify("Password saved");
    }

    clearForm();
    setShowPasswordInput(false);
  };

  const editPassword = (id) => {
    const item = passwords.find((p) => p.id === id);
    if (!item) return;
    setForm({ ...item });
    // scroll to top of form on small screens
    window.scrollTo({ top: 0, behavior: "smooth" });
    setShowPasswordInput(true);
  };

  const deletePassword = (id) => {
    if (!confirm("Do you really want to delete this password?")) return;
    const filtered = passwords.filter((p) => p.id !== id);
    persist(filtered);
    notify("Password deleted");
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      notify("Copied to clipboard");
    } catch (e) {
      console.error(e);
      notify("Unable to copy");
    }
  };

  // toggle visibility of main input
  const toggleInputEye = () => setShowPasswordInput((s) => !s);

  return (
    <div className="min-h-screen bg-neutral-900 text-white relative py-10 px-4">
      <ToastContainer />

      {/* background radial glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.14),transparent)]" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="inline-flex items-center gap-3 text-4xl font-extrabold tracking-tight">
            <span className="inline-block rounded-full bg-gradient-to-br from-green-400 to-green-600 p-2 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 fill-white">
                <path d="M12 2C8.134 2 5 5.134 5 9v3H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1V9c0-3.866-3.134-7-7-7zM9 12V9a3 3 0 0 1 6 0v3H9z" />
              </svg>
            </span>
            <span>Pass<span className="text-green-400">OP</span></span>
          </h1>
          <p className="mt-2 text-green-200">Your personal, secure password manager</p>
        </header>

        {/* Main container */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Form card */}
          <div className="md:col-span-1">
            <div className="rounded-2xl bg-neutral-800/60 p-6 shadow-xl backdrop-blur-md ring-1 ring-white/6">
              <h2 className="mb-4 text-xl font-semibold">Add / Edit Password</h2>

              <div className="space-y-3">
                <label className="block text-sm text-neutral-300">Website or App URL</label>
                <input
                  name="site"
                  value={form.site}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full rounded-full border border-green-600/30 bg-neutral-900/40 px-4 py-2 text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-green-500/40"
                />

                <label className="block text-sm text-neutral-300">Username / Email</label>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="yourname@example.com"
                  className="w-full rounded-full border border-green-600/30 bg-neutral-900/40 px-4 py-2 text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-green-500/40"
                />

                <label className="block text-sm text-neutral-300">Password</label>
                <div className="relative">
                  <input
                    ref={passwordRef}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Type a strong password"
                    type={showPasswordInput ? "text" : "password"}
                    className="w-full rounded-full border border-green-600/30 bg-neutral-900/40 px-4 py-2 pr-12 text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-green-500/40"
                  />

                  <button
                    aria-label={showPasswordInput ? "Hide password" : "Show password"}
                    onClick={toggleInputEye}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-300 hover:text-white"
                    type="button"
                  >
                    {/* eye icon */}
                    {showPasswordInput ? (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6">
                        <path fill="currentColor" d="M12 5c4.97 0 9.27 3.11 10 7-0.73 3.89-5.03 7-10 7S2.73 15.89 2 12c0.73-3.89 5.03-7 10-7zm0 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6">
                        <path fill="currentColor" d="M12 5c-6 0-10 7-10 7s4 7 10 7 10-7 10-7-4-7-10-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
                      </svg>
                    )}
                  </button>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={savePassword}
                    className="inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 font-medium text-neutral-900 shadow hover:bg-green-600 active:scale-95"
                  >
                    {/* save icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-5 w-5 fill-black">
                      <path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zM200 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z" />
                    </svg>
                    {form.id ? "Update" : "Save"}
                  </button>

                  <button
                    onClick={clearForm}
                    className="ml-auto rounded-full border border-white/10 px-4 py-2 text-sm text-neutral-300 hover:bg-white/5"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Tips card */}
            <div className="mt-4 rounded-2xl bg-gradient-to-br from-green-800/20 to-transparent p-4 text-sm text-green-100">
              <h3 className="font-semibold">Tips</h3>
              <ul className="mt-2 list-disc pl-5 text-neutral-300">
                <li>Use unique passwords for each site.</li>
                <li>Click the eye icon to preview passwords while typing.</li>
                <li>Use the copy icon to copy values to clipboard.</li>
              </ul>
            </div>
          </div>

          {/* Passwords list - spans 2 cols on md */}
          <div className="md:col-span-2">
            <div className="rounded-2xl bg-neutral-800/50 p-4 shadow-xl backdrop-blur-md ring-1 ring-white/6">
              <h2 className="mb-4 text-xl font-semibold">Saved Passwords</h2>

              {passwords.length === 0 ? (
                <div className="rounded-lg border border-dashed border-white/6 p-8 text-center text-neutral-400">
                  No passwords yet. Add one from the form.
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Responsive grid: cards on small screens, table-like layout on md+ */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-1">
                    {passwords.map((item) => (
                      <div key={item.id} className="flex flex-col rounded-xl bg-gradient-to-r from-neutral-900/40 to-neutral-900/30 p-4 shadow-sm md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">
                          <div>
                            <div className="mb-1 text-xs text-neutral-400">Site</div>
                            <a href={item.site || '#'} target="_blank" rel="noreferrer" className="max-w-xs truncate text-green-300 hover:underline">
                              {item.site || '—'}
                            </a>
                          </div>

                          <div>
                            <div className="mb-1 text-xs text-neutral-400">Username</div>
                            <div className="flex items-center gap-3">
                              <div className="max-w-xs truncate">{item.username}</div>
                              <button onClick={() => copyText(item.username)} className="rounded-full p-1 text-neutral-300 hover:text-white" aria-label="Copy username">
                                {/* copy icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                                  <path fill="currentColor" d="M19 21H8a2 2 0 0 1-2-2V7h2v12h11v2zM16 3H5a2 2 0 0 0-2 2v11h2V5h11V3z" />
                                </svg>
                              </button>
                            </div>
                          </div>

                          <div>
                            <div className="mb-1 text-xs text-neutral-400">Password</div>
                            <div className="flex items-center gap-3">
                              <div className="max-w-xs truncate">{item.password}</div>
                              <button onClick={() => copyText(item.password)} className="rounded-full p-1 text-neutral-300 hover:text-white" aria-label="Copy password">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                                  <path fill="currentColor" d="M19 21H8a2 2 0 0 1-2-2V7h2v12h11v2zM16 3H5a2 2 0 0 0-2 2v11h2V5h11V3z" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2 md:mt-0">
                          <button onClick={() => editPassword(item.id)} className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                              <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                            </svg>
                            Edit
                          </button>

                          <button onClick={() => deletePassword(item.id)} className="flex items-center gap-2 rounded-full bg-red-600/80 px-3 py-2 text-sm text-white hover:opacity-90">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                              <path fill="currentColor" d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* small footer */}
            <div className="mt-4 text-sm text-neutral-500">Last updated: {passwords.length > 0 ? new Date(passwords[0].createdAt).toLocaleString() : '—'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
