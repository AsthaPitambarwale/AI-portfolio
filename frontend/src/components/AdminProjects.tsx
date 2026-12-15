import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Check, Download, Eye, EyeOff, Github, ImagePlus, Loader2, Pencil, RefreshCw, RotateCcw, Search, Settings, Star, Trash2 } from "lucide-react";
import { CONFIG_FILE } from "../config";
import { applyOverride, isVisible, loadAllRaw, projectKey, type Override } from "../hooks/useProjects";
import { clearGithubCache, fetchRepoFromUrl } from "../lib/githubProjects";
import { prepareImage, type StagedImage } from "../lib/imageUpload";
import {
  EMPTY_CONFIG,
  listRepoImages,
  publishToRepo,
  rawImageUrl,
  readConfigFromRepo,
  verifyLive,
  type OverrideData,
  type PortfolioConfig,
  type RepoTarget,
} from "../lib/portfolioConfig";
import type { Category, Project } from "../types";

const CATEGORIES: Category[] = ["AI/ML", "Full Stack", "Frontend", "Backend"];
const LABEL: Record<Category, string> = { "AI/ML": "AI / ML", "Full Stack": "Full Stack", Frontend: "Frontend", Backend: "Backend" };
const SOURCE_LABEL: Record<Project["source"], string> = { curated: "Curated", github: "GitHub", form: "Added here" };

const TOKEN_KEY = "portfolio-admin-gh-token";
const TARGET_KEY = "portfolio-admin-target";

interface FormState {
  title: string;
  description: string;
  image: string;
  tags: string;
  demoLink: string;
  codeLink: string;
  categories: Category[];
  important: boolean;
}
const EMPTY: FormState = { title: "", description: "", image: "", tags: "", demoLink: "", codeLink: "", categories: ["AI/ML"], important: false };

interface Draft {
  title: string;
  description: string;
  image: string;
}

const field =
  "w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/30 transition-all";

function loadTarget(): RepoTarget {
  try {
    const raw = localStorage.getItem(TARGET_KEY);
    if (raw) return { ...CONFIG_FILE, ...(JSON.parse(raw) as Partial<RepoTarget>) };
  } catch {
    /* ignore */
  }
  return { ...CONFIG_FILE };
}

const blankOverride = (): OverrideData => ({ visible: null, important: null, title: "", description: "", image: "", categories: [] });

// ====================================================================================== image picker
interface PickerProps {
  value: string;
  onChange: (v: string) => void;
  staged: Record<string, StagedImage>;
  onStage: (img: StagedImage) => void;
  repoImages: string[];
  onError: (msg: string) => void;
}

function ImagePicker({ value, onChange, staged, onStage, repoImages, onError }: PickerProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [working, setWorking] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => setBroken(false), [value]);

  const pick = async (file?: File) => {
    if (!file) return;
    setWorking(true);
    try {
      const img = await prepareImage(file);
      onStage(img);
      onChange(img.publicPath);
    } catch (e) {
      onError(e instanceof Error ? e.message : "Could not use that image.");
    } finally {
      setWorking(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const src = staged[value]?.dataUrl ?? (value.startsWith("/assets/") ? (broken ? rawImageUrl(value) : value) : value);
  const hasPreview = value && value !== "live";

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-4 shadow-sm">
      <p className="text-xs text-slate-400">Project image</p>
      <div className="flex gap-4 items-start">
        <div className="w-32 h-20 shrink-0 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-[10px] text-slate-500 text-center p-1">
          {hasPreview ? (
            <img src={src} alt="preview" className="w-full h-full object-cover" onError={() => !broken && value.startsWith("/assets/") && setBroken(true)} />
          ) : value === "live" ? (
            "Live-site screenshot"
          ) : (
            "Automatic (live site or GitHub card)"
          )}
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <input className={field} placeholder="Paste an image link (https://…)" value={value === "live" || value.startsWith("/assets/") ? "" : value} onChange={(e) => onChange(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
            <button type="button" onClick={() => fileRef.current?.click()} disabled={working} className="px-3 py-2 rounded-lg text-xs border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 inline-flex items-center gap-1.5">
              {working ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />} Upload from computer
            </button>
            <button type="button" onClick={() => onChange("live")} className="px-3 py-2 rounded-lg text-xs border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-500">Use live-site screenshot</button>
            <button type="button" onClick={() => onChange("")} className="px-3 py-2 rounded-lg text-xs border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-red-500/60">Automatic</button>
          </div>
          {repoImages.length > 0 && (
            <select className={`${field} py-2`} value={repoImages.includes(value) ? value : ""} onChange={(e) => e.target.value && onChange(e.target.value)} aria-label="Pick an image already in your repo">
              <option value="">…or pick an image already in your repo folder ({repoImages.length})</option>
              {repoImages.map((i) => (
                <option key={i} value={i}>{i.replace("/assets/projects/", "")}</option>
              ))}
            </select>
          )}
          {staged[value] && (
            <p className="text-[11px] text-amber-400">
              New image ({Math.round(staged[value].bytes / 1024)} KB) - it is added to your repo when you press “Publish to GitHub”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ====================================================================================== page
export default function AdminProjects() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY) ?? "");
  const [remember, setRemember] = useState(() => !!localStorage.getItem(TOKEN_KEY));
  const [target, setTarget] = useState<RepoTarget>(loadTarget);
  const [showSettings, setShowSettings] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<"manage" | "add">("manage");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [cfg, setCfg] = useState<PortfolioConfig>(EMPTY_CONFIG);
  const [saved, setSaved] = useState(JSON.stringify(EMPTY_CONFIG));
  const [loadedAt, setLoadedAt] = useState("");
  const dirty = JSON.stringify(cfg) !== saved;

  const [staged, setStaged] = useState<Record<string, StagedImage>>({});
  const [repoImages, setRepoImages] = useState<string[]>([]);
  const [raw, setRaw] = useState<Project[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [syncInfo, setSyncInfo] = useState("");
  const [userInput, setUserInput] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  const [search, setSearch] = useState("");
  const [view, setView] = useState<"all" | "shown" | "hidden" | "important">("all");
  const [source, setSource] = useState<"all" | Project["source"]>("all");
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>({ title: "", description: "", image: "" });

  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [ghUrl, setGhUrl] = useState("");

  const [commitUrl, setCommitUrl] = useState("");
  const [live, setLive] = useState<{ updatedAt: string; raw: boolean; deployed: boolean; tries: number } | null>(null);

  const say = (ok: boolean, text: string) => setMsg({ ok, text });
  const stage = (img: StagedImage) => setStaged((s) => ({ ...s, [img.publicPath]: img }));

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const lastTick = useRef(0);

  // rebuild the full project list when added projects / sync settings change, or on "Sync now"
  useEffect(() => {
    if (!unlocked) return;
    let cancelled = false;
    setLoadingList(true);
    loadAllRaw(cfg.projects, cfg.settings, reloadTick > 0 && reloadTick !== lastTick.current).then((all) => {
      if (cancelled) return;
      lastTick.current = reloadTick;
      setRaw(all);
      setLoadingList(false);
      const gh = all.filter((p) => p.source === "github");
      const fresh = cfg.knownRepos.length ? gh.filter((p) => !cfg.knownRepos.includes(projectKey(p))).length : 0;
      setSyncInfo(cfg.settings.githubSync ? `${gh.length} GitHub repos found${fresh ? ` · ${fresh} new since your last publish` : ""}` : "GitHub sync is off");
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked, cfg.projects, cfg.settings.githubSync, cfg.settings.githubUsername, reloadTick]);

  const unlock = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const t = token.trim();
      const config = await readConfigFromRepo(target, t);
      if (remember) {
        localStorage.setItem(TOKEN_KEY, t);
        sessionStorage.removeItem(TOKEN_KEY);
      } else {
        sessionStorage.setItem(TOKEN_KEY, t);
        localStorage.removeItem(TOKEN_KEY);
      }
      localStorage.setItem(TARGET_KEY, JSON.stringify(target));
      setCfg(config);
      setSaved(JSON.stringify(config));
      setLoadedAt(config.updatedAt);
      setUserInput(config.settings.githubUsername);
      setRepoImages(await listRepoImages(target, t));
      setUnlocked(true);
    } catch (e) {
      say(false, e instanceof Error ? e.message : "Could not connect to GitHub.");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (token) void unlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
    setUnlocked(false);
  };

  // ------------------------------------------------------------------ publish + live check
  const publish = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const used = new Set([...Object.values(cfg.overrides).map((o) => o.image), ...cfg.projects.map((p) => p.image)]);
      const images = Object.values(staged).filter((i) => used.has(i.publicPath)).map((i) => ({ publicPath: i.publicPath, base64: i.base64 }));
      const githubKeys = raw.filter((p) => p.source === "github").map(projectKey);
      const result = await publishToRepo(target, token.trim(), { ...cfg, knownRepos: githubKeys.length ? githubKeys : cfg.knownRepos }, images, loadedAt);
      setCfg(result.config);
      setSaved(JSON.stringify(result.config));
      setLoadedAt(result.config.updatedAt);
      setStaged({});
      setRepoImages(await listRepoImages(target, token.trim()));
      setCommitUrl(result.commitUrl);
      setLive({ updatedAt: result.config.updatedAt, raw: false, deployed: false, tries: 0 });
      say(true, "Saved to GitHub ✔ (one commit). The checks below show when visitors can see it.");
    } catch (e) {
      say(false, e instanceof Error ? e.message : "Could not publish.");
    } finally {
      setBusy(false);
    }
  };

  // poll until the new version is visible from GitHub's CDN and from the deployed site (max ~4 min)
  useEffect(() => {
    if (!live || (live.raw && live.deployed) || live.tries >= 30) return;
    const id = setTimeout(async () => {
      const r = await verifyLive(live.updatedAt);
      setLive((l) => (l && l.updatedAt === live.updatedAt ? { ...l, ...r, tries: l.tries + 1 } : l));
    }, live.tries === 0 ? 1500 : 8000);
    return () => clearTimeout(id);
  }, [live]);

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(cfg, null, 2) + "\n"], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "portfolio-config.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  // ------------------------------------------------------------------ staged edits
  const setSettings = (patch: Partial<PortfolioConfig["settings"]>) => setCfg((c) => ({ ...c, settings: { ...c.settings, ...patch } }));

  const patchOverride = (p: Project, patch: Partial<OverrideData>) => {
    const key = projectKey(p);
    setCfg((c) => ({ ...c, overrides: { ...c.overrides, [key]: { ...(c.overrides[key] ?? blankOverride()), ...patch } } }));
  };

  const asOverride = (p: Project): Override | undefined => {
    const o = cfg.overrides[projectKey(p)];
    return o ? { key: projectKey(p), ...o } : undefined;
  };
  const shownNow = (p: Project) => isVisible(p, asOverride(p), cfg.settings.githubMode);
  const importantNow = (p: Project) => applyOverride(p, asOverride(p)).important === true;

  const resetOverride = (p: Project) => {
    const key = projectKey(p);
    setCfg((c) => {
      const next = { ...c.overrides };
      delete next[key];
      return { ...c, overrides: next };
    });
    setOpenKey(null);
  };

  const toggleCategory = (p: Project, c: Category) => {
    const current = applyOverride(p, asOverride(p)).categories;
    const next = current.includes(c) ? current.filter((x) => x !== c) : [...current, c];
    if (!next.length) return say(false, "A project needs at least one category.");
    patchOverride(p, { categories: next });
  };

  const bulk = (src: Project["source"], visible: boolean) => {
    if (!window.confirm(`${visible ? "Show" : "Hide"} ALL ${SOURCE_LABEL[src]} projects on the portfolio?`)) return;
    setCfg((c) => {
      const overrides = { ...c.overrides };
      raw.filter((p) => p.source === src).forEach((p) => {
        const key = projectKey(p);
        overrides[key] = { ...(overrides[key] ?? blankOverride()), visible };
      });
      return { ...c, overrides };
    });
  };

  const syncNow = () => {
    clearGithubCache(cfg.settings.githubUsername);
    const name = userInput.trim();
    if (name && name !== cfg.settings.githubUsername) setSettings({ githubUsername: name });
    setReloadTick((n) => n + 1);
  };

  // ------------------------------------------------------------------ projects added with the form
  const importFromGithub = async () => {
    setBusy(true);
    try {
      const p = await fetchRepoFromUrl(ghUrl);
      setForm({ title: p.title, description: p.description ?? "", image: "", tags: p.tags.join(", "), demoLink: p.demoLink, codeLink: p.codeLink, categories: p.categories, important: false });
      say(true, "Filled from GitHub. Check the category, then add it.");
    } catch (e) {
      say(false, e instanceof Error ? e.message : "Could not import.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.categories.length) return say(false, "Pick at least one category.");
    const project: Project = {
      id: editingId ?? `added-${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      demoLink: form.demoLink.trim(),
      codeLink: form.codeLink.trim(),
      categories: form.categories,
      source: "form",
      important: form.important,
    };
    setCfg((c) => ({ ...c, projects: editingId ? c.projects.map((p) => (p.id === editingId ? project : p)) : [project, ...c.projects] }));
    say(true, `${editingId ? "Updated" : "Added"} (not live yet). Press "Publish to GitHub" at the bottom to save it permanently.`);
    setForm(EMPTY);
    setGhUrl("");
    setEditingId(null);
    setTab("manage");
  };

  const removeFormProject = (p: Project) => {
    if (!window.confirm(`Remove "${p.title}"?`)) return;
    setCfg((c) => ({ ...c, projects: c.projects.filter((x) => x.id !== p.id) }));
  };

  const editFormProject = (p: Project) => {
    setEditingId(p.id);
    setForm({ title: p.title, description: p.description ?? "", image: p.image, tags: p.tags.join(", "), demoLink: p.demoLink, codeLink: p.codeLink, categories: p.categories, important: !!p.important });
    setTab("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ------------------------------------------------------------------ derived
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return raw
      .map((p) => {
        const ov = cfg.overrides[projectKey(p)];
        const ovObj = ov ? ({ key: projectKey(p), ...ov } as Override) : undefined;
        const eff = applyOverride(p, ovObj);
        return { p, ov, eff, shown: isVisible(p, ovObj, cfg.settings.githubMode), isNew: p.source === "github" && cfg.knownRepos.length > 0 && !cfg.knownRepos.includes(projectKey(p)) };
      })
      .filter((r) => (source === "all" ? true : r.p.source === source))
      .filter((r) => (view === "all" ? true : view === "shown" ? r.shown : view === "hidden" ? !r.shown : r.eff.important === true))
      .filter((r) => !q || `${r.eff.title} ${r.eff.description} ${r.p.codeLink}`.toLowerCase().includes(q));
  }, [raw, cfg.overrides, cfg.settings.githubMode, cfg.knownRepos, search, view, source]);

  const shownCount = raw.filter(shownNow).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-white dark:from-slate-950 dark:via-slate-950 dark:to-[#090b16] text-slate-900 dark:text-white px-4 py-8 sm:py-10 pb-36">
      <div className="max-w-4xl mx-auto">
        <a href="#home" onClick={() => (window.location.hash = "")} className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </a>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">Project manager</h1>
          {unlocked && <button onClick={signOut} className="text-xs text-slate-500 hover:text-red-500 dark:hover:text-red-400 mt-2">Sign out</button>}
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-6 mb-8 max-w-2xl">
          Choose which projects appear, mark important ones ★, set images and categories, and control GitHub sync. Everything is saved into your GitHub repo, so it is permanent.
        </p>

        {msg && <div className={`mb-6 px-4 py-3.5 rounded-2xl text-sm border shadow-sm ${msg.ok ? "bg-green-950/40 border-green-800 text-green-200" : "bg-red-950/40 border-red-900 text-red-200"}`}>{msg.text}</div>}

        {/* ---------------------------------------------------------------- live check after publishing */}
        {live && (
          <div className="mb-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/70 p-5 text-sm space-y-3 shadow-sm">
            <p className="font-medium">Is it live? (checks every few seconds)</p>
            <p className="flex items-center gap-2 text-green-400"><Check className="w-4 h-4" /> Saved to GitHub {commitUrl && <a href={commitUrl} target="_blank" rel="noopener noreferrer" className="underline text-indigo-400">view commit</a>}</p>
            <p className={`flex items-center gap-2 ${live.raw ? "text-green-400" : "text-amber-400"}`}>
              {live.raw ? <Check className="w-4 h-4" /> : <Loader2 className="w-4 h-4 animate-spin" />}
              {live.raw ? "Visitors already get your changes (read directly from GitHub)." : "Waiting for GitHub's cache (up to ~5 minutes)…"}
            </p>
            <p className={`flex items-center gap-2 ${live.deployed ? "text-green-400" : "text-slate-400"}`}>
              {live.deployed ? <Check className="w-4 h-4" /> : <Loader2 className="w-4 h-4 animate-spin" />}
              {live.deployed ? "Vercel has redeployed with the new file." : "Vercel is rebuilding the site (about a minute). Not required for your changes to show."}
            </p>
            {live.tries >= 30 && !live.raw && <p className="text-red-300">Still not visible after 4 minutes. Check the commit exists on branch “{target.branch}” and that the file path matches “Repo settings”.</p>}
          </div>
        )}

        {!unlocked ? (
          <div className="space-y-5 bg-white/90 dark:bg-slate-900/70 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-black/10">
            <div>
              <label className="text-sm text-slate-300">GitHub token</label>
              <p className="text-xs text-slate-500 mt-1 mb-2">
                GitHub → Settings → Developer settings → Personal access tokens → <b>Fine-grained</b> → only your portfolio repo → permission <b>Contents: Read and write</b>.
              </p>
              <input type="password" className={field} value={token} onChange={(e) => setToken(e.target.value)} onKeyDown={(e) => e.key === "Enter" && unlock()} placeholder="github_pat_…" />
              <label className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember on this device (only tick on your own computer)
              </label>
            </div>
            <button onClick={() => setShowSettings(!showSettings)} className="text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 inline-flex items-center gap-1.5">
              <Settings className="w-3.5 h-3.5" /> {showSettings ? "Hide" : "Repo"} settings ({target.repo} · {target.branch})
            </button>
            {showSettings && (
              <div className="grid gap-3 sm:grid-cols-3">
                <input className={field} value={target.repo} onChange={(e) => setTarget({ ...target, repo: e.target.value })} placeholder="owner/repo" aria-label="Repository" />
                <input className={field} value={target.branch} onChange={(e) => setTarget({ ...target, branch: e.target.value })} placeholder="main" aria-label="Branch" />
                <input className={field} value={target.path} onChange={(e) => setTarget({ ...target, path: e.target.value })} placeholder="frontend/public/portfolio-config.json" aria-label="File path" />
              </div>
            )}
            <button onClick={unlock} disabled={busy || !token} className="px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white disabled:opacity-50">
              {busy ? <Loader2 className="w-4 h-4 animate-spin inline" /> : "Connect"}
            </button>
          </div>
        ) : (
          <>
            <div className="inline-flex gap-1 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-6 shadow-sm">
              {([["manage", `Manage projects (${shownCount} shown)`], ["add", editingId ? "Edit project" : "Add new project"]] as const).map(([k, label]) => (
                <button key={k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-xl text-sm transition ${tab === k ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}>
                  {label}
                </button>
              ))}
            </div>

            {tab === "manage" && (
              <>
                {/* ---------------------------------------------------------- GitHub sync controls */}
                <div className="mb-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/70 p-5 sm:p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-sm flex items-center gap-2"><Github className="w-4 h-4" /> GitHub synchronisation</p>
                    <button
                      role="switch"
                      aria-checked={cfg.settings.githubSync}
                      onClick={() => setSettings({ githubSync: !cfg.settings.githubSync })}
                      className={`relative w-12 h-6 rounded-full transition-colors ${cfg.settings.githubSync ? "bg-indigo-600" : "bg-slate-700"}`}
                    >
                      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${cfg.settings.githubSync ? "left-6" : "left-0.5"}`} />
                    </button>
                  </div>
                  {cfg.settings.githubSync && (
                    <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                      <input className={field} value={userInput} onChange={(e) => setUserInput(e.target.value)} onBlur={() => userInput.trim() && setSettings({ githubUsername: userInput.trim() })} placeholder="GitHub username" aria-label="GitHub username" />
                      <select className={field} value={cfg.settings.githubMode} onChange={(e) => setSettings({ githubMode: e.target.value as "approved" | "all" })} aria-label="Which repos to show">
                        <option value="approved">Show only repos I approve</option>
                        <option value="all">Show all public repos automatically</option>
                      </select>
                      <button onClick={syncNow} className="px-4 py-3 rounded-xl text-sm border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 inline-flex items-center justify-center gap-2">
                        <RefreshCw className={`w-4 h-4 ${loadingList ? "animate-spin" : ""}`} /> Sync now
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-slate-500">{syncInfo || "…"}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mb-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input className={`${field} pl-10`} placeholder="Search projects…" value={search} onChange={(e) => setSearch(e.target.value)} />
                  </div>
                  <select className={`${field} sm:w-40`} value={view} onChange={(e) => setView(e.target.value as typeof view)}>
                    <option value="all">All</option>
                    <option value="shown">Shown only</option>
                    <option value="hidden">Hidden only</option>
                    <option value="important">★ Important</option>
                  </select>
                  <select className={`${field} sm:w-40`} value={source} onChange={(e) => setSource(e.target.value as typeof source)}>
                    <option value="all">All sources</option>
                    <option value="curated">Curated</option>
                    <option value="github">GitHub</option>
                    <option value="form">Added here</option>
                  </select>
                </div>

                <div className="flex flex-wrap gap-2 mb-5 text-xs">
                  {([["github", true, "Show all GitHub"], ["github", false, "Hide all GitHub"], ["curated", false, "Hide all Curated"], ["curated", true, "Show all Curated"]] as const).map(([src, vis, label]) => (
                    <button key={label} onClick={() => bulk(src, vis)} className="px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-500">{label}</button>
                  ))}
                </div>

                {loadingList && <p className="text-sm text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading projects…</p>}
                {!loadingList && rows.length === 0 && <p className="text-sm text-slate-500">No projects match.</p>}

                <div className="space-y-3">
                  {rows.map(({ p, ov, eff, shown, isNew }) => {
                    const key = projectKey(p);
                    const isOpen = openKey === key;
                    const star = eff.important === true;
                    return (
                      <div key={key} className={`rounded-2xl border bg-white/90 dark:bg-slate-900/70 p-4 sm:p-5 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 ${star ? "border-amber-400/50" : "border-slate-200 dark:border-slate-800"} ${shown ? "" : "opacity-60"}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate flex items-center gap-2">
                              {eff.title}
                              {isNew && <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/15 text-green-400">New</span>}
                            </p>
                            <p className="text-xs text-slate-500 truncate">{SOURCE_LABEL[p.source]}{p.codeLink ? ` · ${p.codeLink.replace("https://github.com/", "")}` : ""}</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {p.source !== "form" && (
                              <button
                                onClick={() => patchOverride(p, { important: !importantNow(p) })}
                                aria-pressed={star}
                                title={star ? "Remove the ★ Important tag" : "Mark as ★ Important"}
                                className={`p-2 rounded-full border transition ${star ? "border-amber-400/60 bg-amber-400/15 text-amber-400" : "border-slate-700 text-slate-500 hover:text-amber-400 hover:border-amber-400/50"}`}
                              >
                                <Star className="w-4 h-4" fill={star ? "currentColor" : "none"} />
                              </button>
                            )}
                            {p.source === "form" ? (
                              <>
                                <button onClick={() => editFormProject(p)} aria-label="Edit" className="p-2 text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400"><Pencil className="w-4 h-4" /></button>
                                <button onClick={() => removeFormProject(p)} aria-label="Remove" className="p-2 text-slate-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                              </>
                            ) : (
                              <button
                                onClick={() => patchOverride(p, { visible: !shownNow(p) })}
                                aria-pressed={shown}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ${shown ? "bg-green-500/10 border-green-500/40 text-green-400" : "border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-indigo-500"}`}
                              >
                                {shown ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                                {shown ? "Shown" : "Hidden"}
                              </button>
                            )}
                          </div>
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
                              className="ml-auto text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3.5 h-3.5" /> {isOpen ? "Close" : "Edit details & image"}
                            </button>
                          </div>
                        )}

                        {isOpen && (
                          <div className="mt-4 space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                            <input className={field} placeholder={`Title (default: ${p.title})`} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                            <textarea className={`${field} resize-none`} rows={2} placeholder="Description (leave empty to keep the original)" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
                            <ImagePicker value={draft.image} onChange={(v) => setDraft({ ...draft, image: v })} staged={staged} onStage={stage} repoImages={repoImages} onError={(t) => say(false, t)} />
                            <div className="flex gap-2">
                              <button onClick={() => { patchOverride(p, draft); setOpenKey(null); }} className="px-4 py-2 rounded-xl text-sm bg-gradient-to-r from-purple-600 to-indigo-600 text-white">Apply</button>
                              <button onClick={() => resetOverride(p)} className="px-4 py-2 rounded-xl text-sm border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 inline-flex items-center gap-1.5"><RotateCcw className="w-3.5 h-3.5" /> Reset to default</button>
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
                <div className="mb-6 bg-white/85 dark:bg-slate-900/70 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <label className="text-sm text-slate-300 flex items-center gap-2 mb-2"><Github className="w-4 h-4" /> Quick fill from a GitHub repo URL (optional)</label>
                  <div className="flex gap-2">
                    <input className={field} value={ghUrl} onChange={(e) => setGhUrl(e.target.value)} placeholder="https://github.com/AsthaPitambarwale/my-ml-project" />
                    <button type="button" onClick={importFromGithub} disabled={busy || !ghUrl} className="px-4 rounded-xl text-sm border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 disabled:opacity-50 whitespace-nowrap">Fill</button>
                  </div>
                </div>

                <form onSubmit={submit} className="space-y-5 bg-white/90 dark:bg-slate-900/70 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-black/10">
                  <input className={field} required maxLength={120} placeholder="Project title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                  <textarea className={`${field} resize-none`} rows={3} maxLength={600} placeholder="Short description (the AI assistant learns it too)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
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
                  <ImagePicker value={form.image} onChange={(v) => setForm({ ...form, image: v })} staged={staged} onStage={stage} repoImages={repoImages} onError={(t) => say(false, t)} />
                  <label className="flex items-center gap-2 text-sm text-slate-300">
                    <input type="checkbox" checked={form.important} onChange={(e) => setForm({ ...form, important: e.target.checked })} /> Mark as <span className="text-amber-400 font-medium">★ Important</span> (special tag, shown first)
                  </label>
                  <div className="flex gap-3">
                    <button type="submit" className="px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white">{editingId ? "Update project" : "Add project"}</button>
                    {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY); }} className="px-6 py-3 rounded-xl text-sm border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">Cancel edit</button>}
                  </div>
                </form>
              </>
            )}
          </>
        )}
      </div>

      {unlocked && (
        <div className="fixed bottom-0 inset-x-0 z-50 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl shadow-[0_-8px_30px_rgba(15,23,42,0.08)] dark:shadow-black/20">
          <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
            <p className={`text-sm mr-auto ${dirty ? "text-amber-400" : "text-slate-500"}`}>{dirty ? "● Unpublished changes" : "✓ Everything is published"}</p>
            <button onClick={downloadJson} className="px-3 py-2 rounded-full text-xs border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-500 inline-flex items-center gap-1.5" title="Backup copy of your settings">
              <Download className="w-3.5 h-3.5" /> JSON
            </button>
            {dirty && <button onClick={() => window.location.reload()} className="px-3 py-2 rounded-full text-xs border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-red-500/60">Discard</button>}
            <button onClick={publish} disabled={busy || !dirty} className="px-5 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white disabled:opacity-40 inline-flex items-center gap-2">
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} Publish to GitHub
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
