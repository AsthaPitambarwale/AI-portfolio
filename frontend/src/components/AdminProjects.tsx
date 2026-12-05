import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, Github, Loader2, Pencil, RotateCcw, Search, Trash2 } from "lucide-react";
import { API_URL } from "../config";
import { applyOverride, isVisible, loadEverything, projectKey, type Override } from "../hooks/useProjects";
import { fetchRepoFromUrl } from "../lib/githubProjects";
import type { Category, Project } from "../types";

const CATEGORIES: Category[] = ["AI/ML", "Full Stack", "Frontend", "Backend"];
const LABEL: Record<Category, string> = { "AI/ML": "AI / ML", "Full Stack": "Full Stack", Frontend: "Frontend", Backend: "Backend" };
const KEY_STORE = "portfolio-admin-key";
const SOURCE_LABEL: Record<Project["source"], string> = { curated: "Curated", github: "GitHub", form: "Added here" };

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
const EMPTY: FormState = { title: "", description: "", image: "", tags: "", demoLink: "", codeLink: "", categories: ["AI/ML"], featured: false };

interface Draft {
  title: string;
  description: string;
  image: string;
}

const field =
  "w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all";

export default function AdminProjects() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(KEY_STORE) ?? "");
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<"manage" | "add">("manage");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // manage tab
  const [items, setItems] = useState<Project[]>([]);
  const [overrides, setOverrides] = useState<Record<string, Override>>({});
  const [loadingList, setLoadingList] = useState(false);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"all" | "shown" | "hidden">("all");
  const [source, setSource] = useState<"all" | Project["source"]>("all");
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>({ title: "", description: "", image: "" });

  // add tab
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [ghUrl, setGhUrl] = useState("");

  const say = (ok: boolean, text: string) => setMsg({ ok, text });
  const headers = useCallback(() => ({ "Content-Type": "application/json", "X-Admin-Key": adminKey }), [adminKey]);

  const reload = useCallback(async () => {
    setLoadingList(true);
    const { all, overrides: ovs } = await loadEverything();
    setItems(all);
    setOverrides(Object.fromEntries(ovs.map((o) => [o.key, o])));
    setLoadingList(false);
  }, []);

  const unlock = async () => {
    if (!API_URL) return say(false, "VITE_API_URL is not set, so there is no backend to talk to.");
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/projects/admin/check`, { headers: headers() });
      if (res.ok) {
        sessionStorage.setItem(KEY_STORE, adminKey);
        setUnlocked(true);
        setMsg(null);
        void reload();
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

  useEffect(() => {
    if (adminKey && API_URL) void unlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ------------------------------------------------------------------ overrides (curated + GitHub projects)
  const blank = (p: Project): Override => ({ key: projectKey(p), visible: null, title: "", description: "", image: "", categories: [] });

  const saveOverride = async (p: Project, patch: Partial<Override>) => {
    const key = projectKey(p);
    const next: Override = { ...(overrides[key] ?? blank(p)), ...patch, key };
    setOverrides((o) => ({ ...o, [key]: next })); // optimistic: the switch moves instantly
    try {
      const res = await fetch(`${API_URL}/projects/overrides`, {
        method: "PUT",
        headers: headers(),
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error();
    } catch {
      say(false, "Couldn't save that change (wrong key, or the backend is offline).");
      void reload();
    }
  };

  const resetOverride = async (p: Project) => {
    const key = projectKey(p);
    await fetch(`${API_URL}/projects/overrides?key=${encodeURIComponent(key)}`, { method: "DELETE", headers: headers() });
    say(true, "Reset to the default.");
    setOpenKey(null);
    void reload();
  };

  const toggleShow = (p: Project) => {
    const ov = overrides[projectKey(p)];
    void saveOverride(p, { visible: !isVisible(p, ov) });
  };

  const toggleCategory = (p: Project, c: Category) => {
    const ov = overrides[projectKey(p)];
    const current = applyOverride(p, ov).categories;
    const next = current.includes(c) ? current.filter((x) => x !== c) : [...current, c];
    if (!next.length) return say(false, "A project needs at least one category.");
    void saveOverride(p, { categories: next });
  };

  const bulk = async (src: Project["source"], visible: boolean) => {
    if (!window.confirm(`${visible ? "Show" : "Hide"} ALL ${SOURCE_LABEL[src]} projects on the portfolio?`)) return;
    setBusy(true);
    await Promise.all(items.filter((p) => p.source === src).map((p) => saveOverride(p, { visible })));
    setBusy(false);
    say(true, `Done. ${SOURCE_LABEL[src]} projects are now ${visible ? "shown" : "hidden"}.`);
  };

  // ------------------------------------------------------------------ projects added with the form (stored in DB)
  const importFromGithub = async () => {
    setBusy(true);
    try {
      const p = await fetchRepoFromUrl(ghUrl);
      setForm({ title: p.title, description: p.description ?? "", image: "", tags: p.tags.join(", "), demoLink: p.demoLink, codeLink: p.codeLink, categories: p.categories, featured: false });
      say(true, "Filled from GitHub. Check the category, then save.");
    } catch (e) {
      say(false, e instanceof Error ? e.message : "Could not import.");
    } finally {
      setBusy(false);
    }
  };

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
      const res = await fetch(`${API_URL}/projects${editingId ? `/${editingId}` : ""}`, { method: editingId ? "PUT" : "POST", headers: headers(), body });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        say(false, typeof data.detail === "string" ? data.detail : "Could not save (check the fields).");
      } else {
        say(true, editingId ? "Project updated ✔" : "Project added ✔ - it is live now.");
        setForm(EMPTY);
        setGhUrl("");
        setEditingId(null);
        setTab("manage");
        void reload();
      }
    } catch {
      say(false, "Can't reach the backend.");
    } finally {
      setBusy(false);
    }
  };

  const removeFormProject = async (p: Project) => {
    if (!window.confirm(`Delete "${p.title}" permanently?`)) return;
    const res = await fetch(`${API_URL}/projects/${Number(p.id.replace("form-", ""))}`, { method: "DELETE", headers: headers() });
    say(res.ok, res.ok ? "Deleted." : "Could not delete.");
    void reload();
  };

  const editFormProject = (p: Project) => {
    setEditingId(Number(p.id.replace("form-", "")));
    setForm({ title: p.title, description: p.description ?? "", image: p.image, tags: p.tags.join(", "), demoLink: p.demoLink, codeLink: p.codeLink, categories: p.categories, featured: !!p.featured });
    setTab("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ------------------------------------------------------------------ derived list
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items
      .map((p) => {
        const ov = overrides[projectKey(p)];
        return { p, ov, eff: applyOverride(p, ov), shown: isVisible(p, ov) };
      })
      .filter((r) => (source === "all" ? true : r.p.source === source))
      .filter((r) => (view === "all" ? true : view === "shown" ? r.shown : !r.shown))
      .filter((r) => !q || `${r.eff.title} ${r.eff.description} ${r.p.codeLink}`.toLowerCase().includes(q));
  }, [items, overrides, search, view, source]);

  const shownCount = items.filter((p) => isVisible(p, overrides[projectKey(p)])).length;

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <a href="#home" onClick={() => (window.location.hash = "")} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </a>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent mb-2">Project manager</h1>
        <p className="text-slate-400 text-sm mb-8">Choose which projects appear on your portfolio, which category each one belongs to, and add new ones. No code needed.</p>

        {msg && (
          <div className={`mb-6 px-4 py-3 rounded-xl text-sm border ${msg.ok ? "bg-green-950/40 border-green-800 text-green-200" : "bg-red-950/40 border-red-900 text-red-200"}`}>{msg.text}</div>
        )}

        {!unlocked ? (
          <div className="space-y-4 bg-slate-900/70 p-6 rounded-2xl border border-slate-800">
            <label className="text-sm text-slate-300">Admin key (the ADMIN_KEY from backend/.env)</label>
            <input type="password" className={field} value={adminKey} onChange={(e) => setAdminKey(e.target.value)} onKeyDown={(e) => e.key === "Enter" && unlock()} placeholder="••••••••" />
            <button onClick={unlock} disabled={busy || !adminKey} className="px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white disabled:opacity-50">
              {busy ? <Loader2 className="w-4 h-4 animate-spin inline" /> : "Unlock"}
            </button>
          </div>
        ) : (
          <>
            {/* tabs */}
            <div className="inline-flex gap-1 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 mb-6">
              {([["manage", `Manage projects (${shownCount} shown)`], ["add", editingId ? "Edit project" : "Add new project"]] as const).map(([k, label]) => (
                <button key={k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-xl text-sm transition ${tab === k ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}>
                  {label}
                </button>
              ))}
            </div>

            {tab === "manage" && (
              <>
                <div className="flex flex-col sm:flex-row gap-3 mb-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input className={`${field} pl-10`} placeholder="Search projects…" value={search} onChange={(e) => setSearch(e.target.value)} />
                  </div>
                  <select className={`${field} sm:w-40`} value={view} onChange={(e) => setView(e.target.value as typeof view)}>
                    <option value="all">All</option>
                    <option value="shown">Shown only</option>
                    <option value="hidden">Hidden only</option>
                  </select>
                  <select className={`${field} sm:w-40`} value={source} onChange={(e) => setSource(e.target.value as typeof source)}>
                    <option value="all">All sources</option>
                    <option value="curated">Curated</option>
                    <option value="github">GitHub</option>
                    <option value="form">Added here</option>
                  </select>
                </div>

                <div className="flex flex-wrap gap-2 mb-5 text-xs">
                  <button disabled={busy} onClick={() => bulk("github", true)} className="px-3 py-1.5 rounded-full border border-slate-700 text-slate-300 hover:border-indigo-500">Show all GitHub</button>
                  <button disabled={busy} onClick={() => bulk("github", false)} className="px-3 py-1.5 rounded-full border border-slate-700 text-slate-300 hover:border-indigo-500">Hide all GitHub</button>
                  <button disabled={busy} onClick={() => bulk("curated", false)} className="px-3 py-1.5 rounded-full border border-slate-700 text-slate-300 hover:border-indigo-500">Hide all Curated</button>
                  <button disabled={busy} onClick={() => bulk("curated", true)} className="px-3 py-1.5 rounded-full border border-slate-700 text-slate-300 hover:border-indigo-500">Show all Curated</button>
                </div>

                {loadingList && <p className="text-sm text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading projects from GitHub and your list…</p>}
                {!loadingList && rows.length === 0 && <p className="text-sm text-slate-500">No projects match.</p>}

                <div className="space-y-3">
                  {rows.map(({ p, ov, eff, shown }) => {
                    const key = projectKey(p);
                    const isOpen = openKey === key;
                    return (
                      <div key={key} className={`rounded-2xl border bg-slate-900/70 p-4 transition ${shown ? "border-slate-800" : "border-slate-800 opacity-60"}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate">{eff.title}</p>
                            <p className="text-xs text-slate-500 truncate">{SOURCE_LABEL[p.source]}{p.codeLink ? ` · ${p.codeLink.replace("https://github.com/", "")}` : ""}</p>
                          </div>
                          {p.source === "form" ? (
                            <div className="flex gap-1 shrink-0">
                              <button onClick={() => editFormProject(p)} aria-label="Edit" className="p-2 text-slate-400 hover:text-indigo-400"><Pencil className="w-4 h-4" /></button>
                              <button onClick={() => removeFormProject(p)} aria-label="Delete" className="p-2 text-slate-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          ) : (
                            <button
                              onClick={() => toggleShow(p)}
                              aria-pressed={shown}
                              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ${shown ? "bg-green-500/10 border-green-500/40 text-green-400" : "border-slate-700 text-slate-400 hover:border-indigo-500"}`}
                            >
                              {shown ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                              {shown ? "Shown" : "Hidden"}
                            </button>
                          )}
                        </div>

                        {p.source !== "form" && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {CATEGORIES.map((c) => (
                              <button key={c} onClick={() => toggleCategory(p, c)} className={`px-3 py-1 rounded-full text-xs transition ${eff.categories.includes(c) ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"}`}>
                                {LABEL[c]}
                              </button>
                            ))}
                            <button
                              onClick={() => {
                                setOpenKey(isOpen ? null : key);
                                setDraft({ title: ov?.title ?? "", description: ov?.description ?? "", image: ov?.image ?? "" });
                              }}
                              className="ml-auto text-xs text-slate-400 hover:text-indigo-400 inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3.5 h-3.5" /> {isOpen ? "Close" : "Edit details"}
                            </button>
                          </div>
                        )}

                        {isOpen && (
                          <div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
                            <input className={field} placeholder={`Title (default: ${p.title})`} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                            <textarea className={`${field} resize-none`} rows={2} placeholder="Description (leave empty to keep the original)" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
                            <input className={field} placeholder='Image URL - or type  live  to use a screenshot of the live website' value={draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })} />
                            <div className="flex gap-2">
                              <button onClick={() => { void saveOverride(p, draft); say(true, "Saved."); setOpenKey(null); }} className="px-4 py-2 rounded-xl text-sm bg-gradient-to-r from-purple-600 to-indigo-600 text-white">Save changes</button>
                              <button onClick={() => resetOverride(p)} className="px-4 py-2 rounded-xl text-sm border border-slate-700 text-slate-300 inline-flex items-center gap-1.5"><RotateCcw className="w-3.5 h-3.5" /> Reset to default</button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {tab === "add" && (
              <>
                <div className="mb-6 bg-slate-900/70 p-5 rounded-2xl border border-slate-800">
                  <label className="text-sm text-slate-300 flex items-center gap-2 mb-2"><Github className="w-4 h-4" /> Quick fill from a GitHub repo URL (optional)</label>
                  <div className="flex gap-2">
                    <input className={field} value={ghUrl} onChange={(e) => setGhUrl(e.target.value)} placeholder="https://github.com/AsthaPitambarwale/my-ml-project" />
                    <button type="button" onClick={importFromGithub} disabled={busy || !ghUrl} className="px-4 rounded-xl text-sm border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 disabled:opacity-50 whitespace-nowrap">Fill</button>
                  </div>
                </div>

                <form onSubmit={submit} className="space-y-4 bg-slate-900/70 p-6 rounded-2xl border border-slate-800">
                  <input className={field} required maxLength={120} placeholder="Project title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                  <textarea className={`${field} resize-none`} rows={3} maxLength={600} placeholder="Short description (also taught to the AI chatbot)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  <div>
                    <p className="text-sm text-slate-300 mb-2">Category *</p>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map((c) => (
                        <button type="button" key={c} onClick={() => setForm((f) => ({ ...f, categories: f.categories.includes(c) ? f.categories.filter((x) => x !== c) : [...f.categories, c] }))} className={`px-4 py-2 rounded-full text-sm transition ${form.categories.includes(c) ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                          {c === "AI/ML" ? "AI / ML & GenAI" : c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input className={field} placeholder="Tech stack, comma separated (Python, TensorFlow, FastAPI, React)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
                  <input className={field} placeholder="Live demo URL (used for the automatic website preview)" value={form.demoLink} onChange={(e) => setForm({ ...form, demoLink: e.target.value })} />
                  <input className={field} placeholder="GitHub / code URL" value={form.codeLink} onChange={(e) => setForm({ ...form, codeLink: e.target.value })} />
                  <input className={field} placeholder="Image URL (leave empty = screenshot of the live website)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                  <label className="flex items-center gap-2 text-sm text-slate-300">
                    <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Pin to the top of its category
                  </label>
                  <div className="flex gap-3">
                    <button type="submit" disabled={busy} className="px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white disabled:opacity-50">
                      {busy ? <Loader2 className="w-4 h-4 animate-spin inline" /> : editingId ? "Update project" : "Add project"}
                    </button>
                    {editingId && (
                      <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="px-6 py-3 rounded-xl text-sm border border-slate-700 text-slate-300">Cancel edit</button>
                    )}
                  </div>
                </form>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
