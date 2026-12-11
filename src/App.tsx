import { useEffect, useState, type FormEvent } from "react";

type Tab = "home" | "shadowing" | "games" | "admin";

interface CommentItem {
  id: string;
  author: string;
  text: string;
  time: string;
}

const PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PL8dPuuaLjXtNlWJZQ2hCVSRpBI8OxId6c";

const SENTENCES = [
  {
    en: "Deep focus builds lasting mastery; short distractions steal your time.",
    uz: "Chuqur diqqat uzoq muddatli mahoratni yaratadi; qisqa chalg'ishlar vaqtingizni o'g'irlaydi.",
  },
  {
    en: "Listen closely to the rhythm, stress, and tone before you speak.",
    uz: "Gapirishdan oldin ritm, urg'u va ohangni diqqat bilan tinglang.",
  },
  {
    en: "Consistent daily effort outperforms occasional bursts of energy.",
    uz: "Doimiy kundalik harakat vaqti-vaqti bilan bo'ladigan kuchli urinishdan ustun.",
  },
];

const GAMES = [
  ["Focus Pulse (Diqqat Zarbi)", "Spot the odd gold signal.", "120", "focus"],
  ["Gold Grid Memory", "Recall illuminated tile sequences.", "150", "memory"],
  ["Shadow Lexicon", "Match English words to meanings.", "140", "word"],
  ["Chrono Logic", "Complete numerical patterns.", "160", "logic"],
] as const;

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [userName, setUserName] = useState("Guest Listener");
  const [activeListeners, setActiveListeners] = useState(48);
  const [shadowIndex, setShadowIndex] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: "1",
      author: "Kozimjon",
      text: "Welcome to GoldMind Podkast. Stay focused and avoid short-form noise.",
      time: "Today",
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [adminPin, setAdminPin] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [spotlightNote, setSpotlightNote] = useState(
    "Our World Long-Form Series (2–4h) • Zero Shorts Distraction"
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveListeners((previous) =>
        Math.max(24, previous + (Math.random() > 0.5 ? 1 : -1))
      );
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const signIn = () => {
    setUserName((name) =>
      name === "Guest Listener" ? "Google Member (Kozimjon)" : "Guest Listener"
    );
  };

  const handleAddComment = (event: FormEvent) => {
    event.preventDefault();
    if (!newComment.trim()) return;
    setComments((previous) => [
      {
        id: String(Date.now()),
        author: userName,
        text: newComment.trim(),
        time: "Just now",
      },
      ...previous,
    ]);
    setNewComment("");
  };

  const checkPin = (event: FormEvent) => {
    event.preventDefault();
    setAdminUnlocked(adminPin === "2026");
  };

  const sentence = SENTENCES[shadowIndex];

  return (
    <div className="app">
      <header className="header">
        <div className="headerInner">
          <div>
            <h1>GoldMind Podkast <span>(Oltin Aql Podkasti)</span></h1>
            <p>Curated by KOZIMJON MAXMUDOV · Active listeners: <strong>{activeListeners}</strong></p>
          </div>
          <button className="outlineButton" type="button" onClick={signIn}>
            {userName === "Guest Listener" ? "Sign in with Google" : `${userName} (Sign out)`}
          </button>
        </div>
        <nav className="nav" aria-label="Asosiy menyu">
          {([
            ["home", "Home"],
            ["shadowing", "Shadowing"],
            ["games", "Brain Suite"],
            ["admin", "Admin"],
          ] as [Tab, string][]).map(([key, label]) => (
            <button
              type="button"
              key={key}
              className={tab === key ? "navButton active" : "navButton"}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <p className="eyebrow">Long-Form Sanctuary</p>
          <h2>{spotlightNote}</h2>
          <p>
            Step away from rapid short clips and train deep attention with 2–4 hour
            educational documentaries and spoken English shadowing.
          </p>
          <div className="actions">
            <a className="goldButton" href={PLAYLIST_URL} target="_blank" rel="noreferrer">
              Open Our World Playlist
            </a>
            <button className="outlineButton" type="button" onClick={() => setTab("shadowing")}>
              Start Shadowing
            </button>
          </div>
        </section>

        {tab === "home" && (
          <section className="panel">
            <h3>Community Notes</h3>
            <form className="commentForm" onSubmit={handleAddComment}>
              <input
                value={newComment}
                onChange={(event) => setNewComment(event.target.value)}
                placeholder="Write a note..."
              />
              <button className="goldButton" type="submit">Post</button>
            </form>
            <div className="comments">
              {comments.map((comment) => (
                <article className="comment" key={comment.id}>
                  <div><strong>{comment.author}</strong><time>{comment.time}</time></div>
                  <p>{comment.text}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === "shadowing" && (
          <section className="panel">
            <h3>English Shadowing Practice</h3>
            <div className="sentence">
              <p className="english">{sentence.en}</p>
              <p>{sentence.uz}</p>
            </div>
            <button
              className="goldButton"
              type="button"
              onClick={() => setShadowIndex((index) => (index + 1) % SENTENCES.length)}
            >
              Next Line
            </button>
          </section>
        )}

        {tab === "games" && (
          <section className="panel">
            <div className="panelHeading">
              <h3>4-Game Brain Training Suite</h3>
              <span>Score: {gameScore}</span>
            </div>
            <div className="games">
              {GAMES.map(([title, description, points, id]) => (
                <article className="game" key={id}>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <button
                    type="button"
                    onClick={() => setGameScore((score) => score + Number(points))}
                  >
                    Complete Round (+{points})
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === "admin" && (
          <section className="panel">
            <h3>Admin Panel</h3>
            {!adminUnlocked ? (
              <form className="adminForm" onSubmit={checkPin}>
                <input
                  type="password"
                  value={adminPin}
                  onChange={(event) => setAdminPin(event.target.value)}
                  placeholder="PIN"
                />
                <button className="goldButton" type="submit">Unlock</button>
              </form>
            ) : (
              <div className="adminUnlocked">
                <p>Unlocked · Active listeners: {activeListeners} · Total comments: {comments.length}</p>
                <label htmlFor="spotlight">Spotlight Banner</label>
                <input
                  id="spotlight"
                  value={spotlightNote}
                  onChange={(event) => setSpotlightNote(event.target.value)}
                />
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
