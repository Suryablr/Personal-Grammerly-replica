import { useEffect, useMemo, useState } from "react";
import { BookOpen, Check, CheckCheck, CircleHelp, Clock3, Copy, FileText, Lightbulb, LoaderCircle, Moon, Plus, ScanText, Settings2, ShieldCheck, Sparkles, Sun, WandSparkles } from "lucide-react";

type Replacement = { value: string; confidence?: number | null };
type Issue = {
  offset: number; length: number; original_text: string; message: string;
  short_message: string; rule_id: string; category: string; issue_type: string;
  replacements: Replacement[];
};
type CheckResult = { language: string; match_count: number; issues: Issue[]; engine: string };

const starter = "Hi sir, the application installation are completed. Some email configuration is pending, they will share the requirements through email.";

export default function App() {
  const [text, setText] = useState(starter);
  const [language, setLanguage] = useState("en-GB");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lastChecked, setLastChecked] = useState("");

  const words = useMemo(() => text.trim() ? text.trim().split(/\\s+/).length : 0, [text]);
  const activeIssue = selected !== null ? result?.issues[selected] : undefined;

  async function checkGrammar(value = text) {
    if (!value.trim()) {
      setResult(null);
      setError("Enter some text to check.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/v1/grammar/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value, language })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Grammar service could not complete the check.");
      setResult(data);
      setSelected(data.issues.length ? 0 : null);
      setLastChecked(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to reach the local grammar service.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (text.trim()) void checkGrammar(text);
      else setResult(null);
    }, 1000);
    return () => window.clearTimeout(timer);
  // Debounce changes in the editor.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, language]);

  function acceptIssue(issue: Issue, replacement: string) {
    const updated = text.slice(0, issue.offset) + replacement + text.slice(issue.offset + issue.length);
    setText(updated);
    setResult(null);
    setSelected(null);
  }

  async function copyText() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  const score = result ? (result.match_count === 0 ? 100 : Math.max(40, 100 - result.match_count * 8)) : null;

  return (
    <div className={dark ? "app dark" : "app"}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><WandSparkles size={19}/></div><div><strong>PrivateWrite</strong><small>YOUR PRIVATE WRITING SPACE</small></div></div>
        <button className="new-doc" onClick={() => { setText(""); setResult(null); }}><Plus size={17}/> New document</button>
        <div className="nav-label">WORKSPACE</div>
        <button className="nav-item active"><FileText size={17}/> Editor</button>
        <button className="nav-item muted" title="Coming in a later milestone"><Clock3 size={17}/> History <span>SOON</span></button>
        <button className="nav-item muted" title="Coming in a later milestone"><BookOpen size={17}/> Dictionary <span>SOON</span></button>
        <div className="sidebar-bottom">
          <div className="privacy-card"><ShieldCheck size={18}/><div><strong>Private by design</strong><small>Text stays on this machine.</small></div></div>
          <button className="nav-item" onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>} Appearance</button>
          <button className="nav-item muted"><Settings2 size={17}/> Settings</button>
          <div className="profile"><div className="avatar">PW</div><div><strong>Personal workspace</strong><small>Local installation</small></div></div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Untitled document</strong></div><div className="top-actions"><span className="local-pill"><span/> LOCAL ENGINE</span><button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="copy-button" onClick={() => void copyText()}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Copied" : "Copy text"}</button></div></header>
        <div className="workspace">
          <section className="editor-column">
            <div className="page-heading"><div><div className="eyebrow">WRITING WORKSPACE</div><h1>Make every word count.</h1><p>Your personal writing assistant. Private, local and always yours.</p></div><div className="doc-icon"><FileText size={23}/></div></div>
            <div className="editor-card">
              <div className="editor-toolbar"><div><span className="document-dot"/><strong>Untitled document</strong><span className="autosave">Local session</span></div><select value={language} onChange={e => setLanguage(e.target.value)} aria-label="English variant"><option value="en-GB">English (UK)</option><option value="en-US">English (US)</option><option value="auto">Auto detect</option></select></div>
              <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Start writing or paste your text here..." spellCheck={false} aria-label="Writing editor"/>
              <div className="editor-footer"><div><span>{words} words</span><i/> <span>{text.length} characters</span></div><button className="check-button" onClick={() => void checkGrammar()} disabled={loading}>{loading ? <LoaderCircle className="spin" size={16}/> : <ScanText size={16}/>} Check writing</button></div>
            </div>
            <div className="below-note"><ShieldCheck size={15}/> Your text is checked locally and is not saved by this Phase 1 version.</div>
            <div className="feature-strip"><div><Sparkles size={17}/><span><strong>AI rewriting</strong><small>Coming in Phase 2</small></span></div><div><WandSparkles size={17}/><span><strong>Tone suggestions</strong><small>Coming in Phase 2</small></span></div><div><BookOpen size={17}/><span><strong>Personal dictionary</strong><small>Coming in Phase 3</small></span></div></div>
          </section>
          <aside className="review-panel">
            <div className="panel-heading"><div><div className="eyebrow">WRITING REVIEW</div><h2>Suggestions</h2></div><div className="panel-spark"><Sparkles size={17}/></div></div>
            <div className="score-card"><div className="score-top"><span>WRITING OVERVIEW</span><CircleHelp size={15}/></div><div className="score-main"><div className="score-number">{score === null ? "—" : score}<small>{score === null ? "Not checked" : "/100"}</small></div><div className="score-description"><strong>{score === null ? "Ready to review" : score >= 90 ? "Looking good!" : "Room to improve"}</strong><small>{result ? `${result.match_count} potential issue${result.match_count === 1 ? "" : "s"} found` : "Run a grammar check to begin."}</small></div></div><div className="score-bar"><span style={{width: `${score ?? 0}%`}}/></div><div className="score-foot"><span>{result ? `${result.engine} · ${language}` : "Local grammar engine"}</span><span>{lastChecked || "Awaiting check"}</span></div></div>
            <div className="suggestion-header"><strong>Corrections</strong><span>{result?.match_count ?? 0}</span></div>
            {loading && <div className="empty-state"><LoaderCircle className="spin" size={22}/><p>Checking your writing…</p></div>}
            {!loading && error && <div className="error-state"><CircleHelp size={19}/><strong>Grammar check unavailable</strong><p>{error}</p><button onClick={() => void checkGrammar()}>Try again</button></div>}
            {!loading && !error && result && result.issues.length === 0 && <div className="success-state"><CheckCheck size={23}/><strong>No issues found</strong><p>LanguageTool did not identify any corrections in this text.</p></div>}
            {!loading && !error && result?.issues.map((issue, index) => <button key={`${issue.rule_id}-${issue.offset}-${index}`} className={`issue-card ${selected === index ? "selected" : ""}`} onClick={() => setSelected(index)}><div className="issue-type"><span className="issue-dot"/>{issue.category || "Suggestion"} <span className="issue-number">#{index + 1}</span></div><strong>{issue.message}</strong><div className="issue-original">“{issue.original_text || "Sentence-level suggestion"}”</div>{issue.replacements[0] && <div className="replacement-preview"><span>{issue.replacements[0].value}</span><span>Suggested</span></div>}</button>)}
            {!loading && !error && !result && <div className="empty-state"><Lightbulb size={23}/><strong>Suggestions will appear here</strong><p>Start typing. Your text is checked automatically using your local grammar engine.</p></div>}
            {activeIssue && !loading && <div className="detail-card"><div className="detail-title"><strong>Selected suggestion</strong><span>{activeIssue.rule_id}</span></div><p>{activeIssue.message}</p>{activeIssue.replacements.length > 0 ? <><div className="detail-label">REPLACEMENT OPTIONS</div>{activeIssue.replacements.map((r, i) => <button className="replacement-option" key={i} onClick={() => acceptIssue(activeIssue, r.value)}><span>{r.value}</span><Check size={15}/></button>)}</> : <p className="no-replacement">No automatic replacement is available for this issue.</p>}<div className="detail-label">CATEGORY</div><span className="category-tag">{activeIssue.category} · {activeIssue.rule_id}</span></div>}
            <div className="panel-bottom"><ShieldCheck size={15}/><span>Suggestions are generated locally. Review every change before using it.</span></div>
          </aside>
        </div>
      </main>
    </div>
  );
}
