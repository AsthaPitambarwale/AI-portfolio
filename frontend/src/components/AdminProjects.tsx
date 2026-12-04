import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Github, Loader2, Pencil, Trash2 } from "lucide-react";
import { API_URL } from "../config";
import { fetchFormProjects } from "../hooks/useProjects";
import { fetchRepoFromUrl } from "../lib/githubProjects";
import type { Category, Project } from "../types";

const CATEGORIES: Category[] = ["AI/ML", "Full Stack", "Frontend", "Backend"];
const KEY_STORE = "portfolio-admin-key";

interface FormState {
  title: string;
  description: string;
  image: string;
  tags: string;
  demoLink: string;
  codeLink: string;
  categories: Category[];
  featured: boolean;
}

const EMPTY: FormState = {
  title: "",
  description: "",
  image: "",
  tags: "",
  demoLink: "",
  codeLink: "",
  categories: ["AI/ML"],
  featured: false,
};

const field =
  "w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all";

export default function AdminProjects() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(KEY_STORE) ?? "");
  const [unlocked, setUnlocked] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [ghUrl, setGhUrl] = useState("");
  const [existing, setExisting] = useState<Project[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const headers = useCallback(
    () => ({ "Content-Type": "application/json", "X-Admin-Key": adminKey }),
    [adminKey],
  );

  const reload = useCallback(async () => setExisting(await fetchFormProjects()), []);

  const say = (ok: boolean, text: string) => setMsg({ ok, text });

  const unlock = async () => {
    if (!API_URL) return say(false, "VITE_API_URL is not set, so there is no backend to talk to.");
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/projects/admin/check`, { headers: headers() });
      if (res.ok) {
        sessionStorage.setItem(KEY_STORE, adminKey);
        setUnlocked(true);
        setMsg(null);
        reload();
      } else {
        const data = await res.json().catch(() => ({}));
        say(false, data.detail ?? "Could not unlock.");
      }
    } catch {
      say(false, "Can't reach the backend. Is it running / awake?");
    } finally {
      setBusy(false);
    }
  };

  // Re-unlock automatically if the key was saved earlier in this browser tab
  useEffect(() => {
    if (adminKey && API_URL) void unlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const importFromGithub = async () => {
    setBusy(true);
    try {
      const p = await fetchRepoFromUrl(ghUrl);
      setForm({
        title: p.title,
        description: p.description ?? "",
        image: p.image,
        tags: p.tags.join(", "),
        demoLink: p.demoLink,
        codeLink: p.codeLink,
        categories: p.categories.length ? p.categories : ["Full Stack"],
        featured: false,
      });
      say(true, "Filled from GitHub. Check the category and tags, then save.");
    } catch (e) {
      say(false, e instanceof Error ? e.message : "Could not import.");
    } finally {
      setBusy(false);
    }
  };

  const toggleCat = (c: Category) =>
    setForm((f) => ({
      ...f,
      categories: f.categories.includes(c) ? f.categories.filter((x) => x !== c) : [...f.categories, c],
    }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.categories.length) return say(false, "Pick at least one category.");
    setBusy(true);
    const body = JSON.stringify({
      title: form.title,
      description: form.description,
      image: form.image,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      categories: form.categories,
      demo_link: form.demoLink,
      code_link: form.codeLink,
      featured: form.featured,
    });
    try {
      const res = await fetch(`${API_URL}/projects${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PUT" : "POST",
        headers: headers(),
        body,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        say(false, typeof data.detail === "string" ? data.detail : "Could not save (check the fields).");
      } else {
        say(true, editingId ? "Project updated ✔" : "Project added ✔ - it is live on your portfolio now.");
        setForm(EMPTY);
        setGhUrl("");
        setEditingId(null);
        reload();
      }
    } catch {
      say(false, "Can't reach the backend.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (p: Project) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    const id = Number(p.id.replace("form-", ""));
    const res = await fetch(`${API_URL}/projects/${id}`, { method: "DELETE", headers: headers() });
    say(res.ok, res.ok ? "Deleted." : "Could not delete.");
    reload();
  };

  const edit = (p: Project) => {
    setEditingId(Number(p.id.replace("form-", "")));
    setForm({
      title: p.title,
      description: p.description ?? "",
      image: p.image,
      tags: p.tags.join(", "),
      demoLink: p.demoLink,
      codeLink: p.codeLink,
      categories: p.categories,
      featured: !!p.featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-2xl mx-auto">
        <a href="#home" onClick={() => (window.location.hash = "")} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </a>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent mb-2">
          Add a project
        </h1>
        <p className="text-slate-400 text-sm mb-8">
          No code needed. Public GitHub repos already appear automatically - use this form for work that isn&apos;t on
          GitHub, or to control the title, image and category.
        </p>

        {msg && (
          <div className={`mb-6 px-4 py-3 rounded-xl text-sm border ${msg.ok ? "bg-green-950/40 border-green-800 text-green-200" : "bg-red-950/40 border-red-900 text-red-200"}`}>
            {msg.text}
          </div>
        )}

        {!unlocked ? (
          <div className="space-y-4 bg-slate-900/70 p-6 rounded-2xl border border-slate-800">
            <label className="text-sm text-slate-300">Admin key (the ADMIN_KEY from backend/.env)</label>
            <input type="password" className={field} value={adminKey} onChange={(e) => setAdminKey(e.target.value)} onKeyDown={(e) => e.key === "Enter" && unlock()} placeholder="••••••••" />
            <button onClick={unlock} disabled={busy || !adminKey} className="px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 disabled:opacity-50">
              {busy ? <Loader2 className="w-4 h-4 animate-spin inline" /> : "Unlock"}
            </button>
          </div>
        ) : (
          <>
            {/* GitHub quick fill */}
            <div className="mb-6 bg-slate-900/70 p-5 rounded-2xl border border-slate-800">
              <label className="text-sm text-slate-300 flex items-center gap-2 mb-2">
                <Github className="w-4 h-4" /> Quick fill from a GitHub repo URL (optional)
              </label>
              <div className="flex gap-2">
                <input className={field} value={ghUrl} onChange={(e) => setGhUrl(e.target.value)} placeholder="https://github.com/AsthaPitambarwale/my-ml-project" />
                <button type="button" onClick={importFromGithub} disabled={busy || !ghUrl} className="px-4 rounded-xl text-sm border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 disabled:opacity-50 whitespace-nowrap">
                  Fill
                </button>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-4 bg-slate-900/70 p-6 rounded-2xl border border-slate-800">
              <input className={field} required maxLength={120} placeholder="Project title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <textarea className={`${field} resize-none`} rows={3} maxLength={600} placeholder="Short description (also taught to the AI chatbot)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

              <div>
                <p className="text-sm text-slate-300 mb-2">Category *</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button type="button" key={c} onClick={() => toggleCat(c)} className={`px-4 py-2 rounded-full text-sm transition ${form.categories.includes(c) ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                      {c === "AI/ML" ? "AI / ML & GenAI" : c}
                    </button>
                  ))}
                </div>
              </div>

              <input className={field} placeholder="Tech stack, comma separated (Python, TensorFlow, FastAPI, React)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
              <input className={field} placeholder="Live demo URL" value={form.demoLink} onChange={(e) => setForm({ ...form, demoLink: e.target.value })} />
              <input className={field} placeholder="GitHub / code URL" value={form.codeLink} onChange={(e) => setForm({ ...form, codeLink: e.target.value })} />
              <input className={field} placeholder="Screenshot URL (leave empty for an automatic card)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />

              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                Pin to the top of its category
              </label>

              <div className="flex gap-3">
                <button type="submit" disabled={busy} className="px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 disabled:opacity-50">
                  {busy ? <Loader2 className="w-4 h-4 animate-spin inline" /> : editingId ? "Update project" : "Add project"}
                </button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="px-6 py-3 rounded-xl text-sm border border-slate-700 text-slate-300">
                    Cancel edit
                  </button>
                )}
              </div>
            </form>

            <h2 className="text-lg font-semibold mt-10 mb-3">Projects added with this form ({existing.length})</h2>
            <div className="space-y-2">
              {existing.length === 0 && <p className="text-sm text-slate-500">Nothing yet.</p>}
              {existing.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{p.title}</p>
                    <p className="text-xs text-slate-500">{p.categories.join(" · ")}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => edit(p)} aria-label="Edit" className="p-2 text-slate-400 hover:text-indigo-400"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => remove(p)} aria-label="Delete" className="p-2 text-slate-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
