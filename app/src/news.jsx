import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Newspaper,
  Link as LinkIcon,
  CalendarDays,
  Search,
  Upload,
  Bookmark,
  Trash2,
  Filter,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Shield,
  Home,
  UserCog,
  ChevronRight,
  FileText,
  Sparkles,
} from "lucide-react";
import "./news.css";

const ADMIN_ID = "biki";
const ADMIN_PASSWORD = "news@2026";

const sampleInput = `📰 Daily Top 10 News
📅 Date: April 4, 2026
________________________________________

1. [Economy & Business]
Nepal sharply increases aviation fuel prices
→ Nepal raised jet fuel prices by up to 117% due to Middle East tensions.
→ This may increase flight fares and affect tourism.
Link:
https://www.reuters.com/business/energy/nepal-raises-aviation-fuel-prices-citing-middle-eastern-conflict-2026-04-01/
________________________________________

2. [Tourism & Crime]
Everest insurance scam worth $20M exposed
→ Trekking guides allegedly made tourists sick to claim insurance.
→ Around 32 people are accused.
Link:
https://nypost.com/2026/04/01/world-news/mt-everest-guides-allegedly-made-tourists-sick-in-20m-scam/
________________________________________

3. [Politics & Society]
Nepal government plans apology to Dalits
→ Government to issue formal apology within 15 days.
→ Seen as a major social justice move.
Link:
https://timesofindia.indiatimes.com/world/south-asia/nepal-to-issue-formal-apology-to-dalits-within-15-days/articleshow/129931637.cms`;

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseIssueDate(dateText) {
  if (!dateText) return 0;
  const parsed = Date.parse(dateText);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function parseNewsInput(raw) {
  if (!raw.trim()) {
    return { title: "Daily Top 10 News", date: "", articles: [] };
  }

  const normalized = raw.replace(/\r/g, "").trim();
  const dateMatch = normalized.match(/📅\s*Date:\s*(.+)/i);
  const titleMatch = normalized.match(/📰\s*(.+)/);

  const blocks = normalized
    .split(/_{5,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const articleBlocks = blocks.slice(1).length
    ? blocks.slice(1)
    : normalized.split(/\n\s*\n(?=\d+\.\s*\[)/g).slice(1);

  const articles = articleBlocks
    .map((block) => {
      const lines = block
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      if (!lines.length) return null;

      const first = lines[0] || "";
      const categoryMatch = first.match(/^\d+\.\s*\[(.+?)\]/);
      const category = categoryMatch ? categoryMatch[1].trim() : "General";
      const headline = lines[1] || "Untitled News";

      const summary = [];
      let link = "";
      let inLinkSection = false;

      for (let i = 2; i < lines.length; i += 1) {
        const line = lines[i];

        if (/^link\s*:?$/i.test(line)) {
          inLinkSection = true;
          continue;
        }

        if (inLinkSection && /^https?:\/\//i.test(line)) {
          link = line;
          continue;
        }

        if (/^https?:\/\//i.test(line)) {
          link = line;
          continue;
        }

        if (line.startsWith("→")) {
          summary.push(line.replace(/^→\s*/, "").trim());
        } else if (!inLinkSection) {
          summary.push(line);
        }
      }

      return {
        id: `${slugify(headline)}-${Math.random().toString(36).slice(2, 7)}`,
        number: parseInt(first.match(/^(\d+)/)?.[1] || "0", 10),
        category,
        headline,
        summary,
        link,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.number - b.number);

  return {
    title: titleMatch?.[1]?.trim() || "Daily Top 10 News",
    date: dateMatch?.[1]?.trim() || "",
    articles,
  };
}

function getStoredValue(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function Header({ onGoHome, onGoAdmin, showAdminButton = false, isAdmin = false }) {
  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <button className="brand-button" onClick={onGoHome}>
          <div className="brand-icon-wrap">
            <Newspaper size={18} />
          </div>
          <div className="brand-text">
            <span className="brand-title">Biki News Portal</span>
            <span className="brand-subtitle">
              {isAdmin ? "Publishing Dashboard" : "Daily News Portal"}
            </span>
          </div>
        </button>

        <nav className="header-actions">
          <button className="ghost-button" onClick={onGoHome}>
            <Home size={16} />
            <span>Home</span>
          </button>

          {showAdminButton && (
            <button className="primary-button small-button" onClick={onGoAdmin}>
              <UserCog size={16} />
              <span>Admin</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="panel empty-state">
      <div className="empty-icon">
        <FileText size={24} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function NewsCard({ article, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.03 }}
      className="news-card"
    >
      <div className="news-card-top">
        <span className="category-badge">{article.category}</span>
        <span className="news-number">#{article.number}</span>
      </div>

      <h3 className="news-title">{article.headline}</h3>

      <div className="news-summary">
        {article.summary.map((point, idx) => (
          <div key={idx} className="summary-row">
            <span className="summary-dot" />
            <p>{point}</p>
          </div>
        ))}
      </div>

      <div className="news-footer">
        {article.link ? (
          <a href={article.link} target="_blank" rel="noreferrer" className="source-link">
            <LinkIcon size={16} />
            <span>Open source</span>
          </a>
        ) : (
          <span className="muted-text">No source link</span>
        )}
      </div>
    </motion.div>
  );
}

function ViewerPage({ issues, activeIssueId, setActiveIssueId, onGoAdmin }) {
  const sortedIssues = useMemo(() => {
    return [...issues].sort(
      (a, b) =>
        parseIssueDate(b.date) - parseIssueDate(a.date) ||
        b.createdAt.localeCompare(a.createdAt)
    );
  }, [issues]);

  const activeIssue = useMemo(() => {
    if (!sortedIssues.length) return null;
    return sortedIssues.find((issue) => issue.id === activeIssueId) || sortedIssues[0];
  }, [sortedIssues, activeIssueId]);

  const categories = useMemo(() => {
    if (!activeIssue) return [];
    return Array.from(new Set(activeIssue.articles.map((item) => item.category)));
  }, [activeIssue]);

  return (
    <div className="page-bg">
      <Header onGoHome={() => {}} onGoAdmin={onGoAdmin} showAdminButton={false} />

      <div className="shell page-section">
        <section className="hero-panel">
          <div className="hero-chip">
            <Sparkles size={14} />
            <span>Daily top 10 news portal</span>
          </div>

          <h1 className="hero-title">Latest News Updates</h1>
          <p className="hero-text">
            Browse published daily news issues. The latest date always appears first for
            readers.
          </p>
        </section>

        <div className="viewer-grid">
          <aside className="sidebar">
            <div className="panel">
              <div className="panel-header">
                <h2>Published Dates</h2>
                <p>Newest issues first</p>
              </div>

              <div className="date-list">
                {sortedIssues.length === 0 ? (
                  <p className="muted-text">No published news yet.</p>
                ) : (
                  sortedIssues.map((issue) => (
                    <button
                      key={issue.id}
                      onClick={() => setActiveIssueId(issue.id)}
                      className={`date-item ${activeIssue?.id === issue.id ? "active" : ""}`}
                    >
                      <div>
                        <strong>{issue.date || "No date"}</strong>
                        <span>{issue.articleCount} stories</span>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                  ))
                )}
              </div>
            </div>
          </aside>

          <main className="content-area">
            {activeIssue ? (
              <>
                <section className="panel issue-header-panel">
                  <div className="issue-meta">
                    <CalendarDays size={16} />
                    <span>{activeIssue.date || "No date detected"}</span>
                  </div>

                  <h2 className="issue-title">{activeIssue.title}</h2>

                  <div className="chip-row">
                    {categories.map((category) => (
                      <span key={category} className="soft-chip">
                        {category}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="news-grid">
                  {activeIssue.articles.map((article, index) => (
                    <NewsCard key={article.id} article={article} index={index} />
                  ))}
                </section>
              </>
            ) : (
              <EmptyState
                title="No news published yet"
                text="Check back later for the next published issue."
              />
            )}
          </main>
        </div>

        <div className="admin-link-wrap">
          <button onClick={onGoAdmin} className="admin-link-button">
            Admin login
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminLogin({
  adminId,
  setAdminId,
  adminPassword,
  setAdminPassword,
  showPassword,
  setShowPassword,
  onLogin,
  error,
  onGoHome,
}) {
  return (
    <div className="page-bg">
      <Header onGoHome={onGoHome} onGoAdmin={() => {}} showAdminButton={false} />

      <div className="shell page-section">
        <section className="hero-panel compact">
          <div className="hero-chip">
            <Shield size={14} />
            <span>Protected admin area</span>
          </div>

          <h1 className="hero-title">Admin Login</h1>
          <p className="hero-text">Sign in to open the news publishing dashboard.</p>
        </section>

        <div className="login-grid">
          <div className="panel login-panel">
            <div className="panel-header">
              <h2>Welcome back</h2>
              <p>Enter your admin ID and password.</p>
            </div>

            <div className="form-group">
              <label>Admin ID</label>
              <input
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="Enter admin ID"
                className="input-field"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter password"
                  className="input-field password-input"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onLogin();
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="password-toggle"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error ? <div className="error-box">{error}</div> : null}

            <button onClick={onLogin} className="primary-button full-width">
              <Lock size={16} />
              <span>Login to Dashboard</span>
            </button>
          </div>

          <div className="panel info-panel">
            <div className="panel-header">
              <h2>After login</h2>
              <p>You will be able to:</p>
            </div>

            <div className="feature-list">
              <div className="feature-item">Paste your daily AI-generated news text</div>
              <div className="feature-item">Preview the parsed news before publishing</div>
              <div className="feature-item">Save and manage issues by date</div>
              <div className="feature-item">Control what visitors see publicly</div>
            </div>

            <div className="note-box">
              This is frontend-only login for quick use. For real production security, connect
              it to a backend later.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({
  rawInput,
  setRawInput,
  parsed,
  savedIssues,
  saveCurrentIssue,
  loadIssue,
  deleteIssue,
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  categories,
  filteredArticles,
  onLogout,
  onGoHome,
}) {
  return (
    <div className="page-bg">
      <Header
        onGoHome={onGoHome}
        onGoAdmin={() => {}}
        showAdminButton={false}
        isAdmin={true}
      />

      <div className="shell page-section">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="dashboard-hero"
        >
          <div className="dashboard-hero-left">
            <div className="hero-chip">
              <Newspaper size={14} />
              <span>Admin publishing dashboard</span>
            </div>

            <h1 className="hero-title">Biki News Portal</h1>
            <p className="hero-text">
              Paste daily news, preview it, publish it, and manage issues shown to visitors.
            </p>
          </div>

          <div className="dashboard-hero-right">
            <div className="stats-grid">
              <div className="stat-card">
                <span>Stories</span>
                <strong>{parsed.articles.length}</strong>
              </div>
              <div className="stat-card">
                <span>Categories</span>
                <strong>{Math.max(categories.length - 1, 0)}</strong>
              </div>
              <div className="stat-card">
                <span>Published</span>
                <strong>{savedIssues.length}</strong>
              </div>
            </div>

            <button className="ghost-button" onClick={onLogout}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </motion.section>

        <div className="dashboard-grid">
          <aside className="dashboard-sidebar">
            <div className="panel">
              <div className="panel-header">
                <h2>Admin Editor</h2>
                <p>Paste your news text in the required format</p>
              </div>

              <textarea
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                className="editor-textarea"
                placeholder="Paste ChatGPT news text here..."
              />

              <div className="action-row">
                <button onClick={saveCurrentIssue} className="primary-button">
                  <Bookmark size={16} />
                  <span>Publish / Save Issue</span>
                </button>

                <button className="secondary-button" onClick={() => setRawInput(sampleInput)}>
                  <Upload size={16} />
                  <span>Load Sample</span>
                </button>

                <button className="text-button" onClick={() => setRawInput("")}>
                  Clear
                </button>
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h2>Published Issues</h2>
                <p>Manage existing saved dates</p>
              </div>

              <div className="published-list">
                {!savedIssues.length && <p className="muted-text">No issues saved yet.</p>}

                {[...savedIssues]
                  .sort(
                    (a, b) =>
                      parseIssueDate(b.date) - parseIssueDate(a.date) ||
                      b.createdAt.localeCompare(a.createdAt)
                  )
                  .map((issue) => (
                    <div key={issue.id} className="published-item">
                      <button onClick={() => loadIssue(issue.id)} className="published-load">
                        <strong>{issue.date || issue.title}</strong>
                        <span>{issue.articleCount} stories</span>
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => deleteIssue(issue.id)}
                        title="Delete issue"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </aside>

          <main className="dashboard-main">
            <section className="panel preview-top-panel">
              <div className="preview-top-row">
                <div>
                  <div className="issue-meta">
                    <CalendarDays size={16} />
                    <span>{parsed.date || "No date detected"}</span>
                  </div>

                  <h2 className="issue-title">{parsed.title || "Daily Top 10 News"}</h2>
                  <p className="section-text">
                    This preview shows how the news will appear to public viewers.
                  </p>
                </div>

                <div className="search-wrap">
                  <Search size={16} className="search-icon" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search news"
                    className="search-input"
                  />
                </div>
              </div>

              <div className="filter-row">
                <div className="filter-label">
                  <Filter size={16} />
                  <span>Categories</span>
                </div>

                <div className="chip-row">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`filter-chip ${activeCategory === category ? "active" : ""}`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {filteredArticles.length ? (
              <section className="news-grid">
                {filteredArticles.map((article, index) => (
                  <NewsCard key={article.id} article={article} index={index} />
                ))}
              </section>
            ) : (
              <EmptyState
                title="No matching articles"
                text="Try another search keyword or category filter."
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function GeetindNewsPortal() {
  const [route, setRoute] = useState("viewer");
  const [rawInput, setRawInput] = useState(sampleInput);
  const [savedIssues, setSavedIssues] = useState(() =>
    getStoredValue("geetind-news-issues", [])
  );
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [adminId, setAdminId] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return localStorage.getItem("geetind-admin-auth") === "true";
    } catch {
      return false;
    }
  });
  const [activeIssueId, setActiveIssueId] = useState("");

  const parsed = useMemo(() => parseNewsInput(rawInput), [rawInput]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(parsed.articles.map((a) => a.category)));
    return ["All", ...unique];
  }, [parsed.articles]);

  const filteredArticles = useMemo(() => {
    return parsed.articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      const haystack =
        `${article.headline} ${article.category} ${article.summary.join(" ")}`.toLowerCase();
      const matchesSearch = haystack.includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [parsed.articles, activeCategory, search]);

  useEffect(() => {
    localStorage.setItem("geetind-news-issues", JSON.stringify(savedIssues));
  }, [savedIssues]);

  useEffect(() => {
    if (!savedIssues.length) {
      setActiveIssueId("");
      return;
    }

    const sorted = [...savedIssues].sort(
      (a, b) =>
        parseIssueDate(b.date) - parseIssueDate(a.date) ||
        b.createdAt.localeCompare(a.createdAt)
    );

    if (!activeIssueId || !savedIssues.some((issue) => issue.id === activeIssueId)) {
      setActiveIssueId(sorted[0].id);
    }
  }, [savedIssues, activeIssueId]);

  function saveCurrentIssue() {
    if (!parsed.articles.length) return;

    const issue = {
      id: `${slugify(parsed.date || parsed.title)}-${Date.now()}`,
      title: parsed.title,
      date: parsed.date,
      rawInput,
      articleCount: parsed.articles.length,
      articles: parsed.articles,
      createdAt: new Date().toISOString(),
    };

    setSavedIssues((prev) => [issue, ...prev.filter((item) => item.rawInput !== rawInput)]);
    setActiveIssueId(issue.id);
    setRoute("viewer");
  }

  function loadIssue(id) {
    const issue = savedIssues.find((item) => item.id === id);
    if (issue) {
      setRawInput(issue.rawInput);
      setActiveCategory("All");
      setSearch("");
    }
  }

  function deleteIssue(id) {
    setSavedIssues((prev) => prev.filter((item) => item.id !== id));
  }

  function handleLogin() {
    if (adminId === ADMIN_ID && adminPassword === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError("");
      localStorage.setItem("geetind-admin-auth", "true");
      setRoute("admin");
      return;
    }

    setLoginError("Invalid admin ID or password.");
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setAdminId("");
    setAdminPassword("");
    setShowPassword(false);
    setLoginError("");
    localStorage.removeItem("geetind-admin-auth");
    setRoute("viewer");
  }

  if (route === "viewer") {
    return (
      <ViewerPage
        issues={savedIssues}
        activeIssueId={activeIssueId}
        setActiveIssueId={setActiveIssueId}
        onGoAdmin={() => setRoute(isLoggedIn ? "admin" : "login")}
      />
    );
  }

  if (route === "login") {
    return (
      <AdminLogin
        adminId={adminId}
        setAdminId={setAdminId}
        adminPassword={adminPassword}
        setAdminPassword={setAdminPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        onLogin={handleLogin}
        error={loginError}
        onGoHome={() => setRoute("viewer")}
      />
    );
  }

  if (route === "admin" && isLoggedIn) {
    return (
      <Dashboard
        rawInput={rawInput}
        setRawInput={setRawInput}
        parsed={parsed}
        savedIssues={savedIssues}
        saveCurrentIssue={saveCurrentIssue}
        loadIssue={loadIssue}
        deleteIssue={deleteIssue}
        search={search}
        setSearch={setSearch}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
        filteredArticles={filteredArticles}
        onLogout={handleLogout}
        onGoHome={() => setRoute("viewer")}
      />
    );
  }

  return (
    <ViewerPage
      issues={savedIssues}
      activeIssueId={activeIssueId}
      setActiveIssueId={setActiveIssueId}
      onGoAdmin={() => setRoute(isLoggedIn ? "admin" : "login")}
    />
  );
}