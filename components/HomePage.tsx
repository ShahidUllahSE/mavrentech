"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { submitWeb3FormsFromClient } from "@/lib/contact/web3forms-client";
import {
  CONTACT_EMAIL,
  GAME_CATEGORIES,
  HERO_COINS,
  PLAYZONE_URL,
  POLICIES,
} from "@/lib/site-data";

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return reduce;
}

function burst(x: number, y: number, color?: string) {
  const cols = ["#22d3ee", "#7c5cff", "#ff4fa3", "#ffb020"];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("i");
    p.className = "pt";
    const a = Math.random() * 6.28;
    const d = 40 + Math.random() * 60;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = color || cols[i % 4];
    p.style.setProperty("--dx", `${Math.cos(a) * d}px`);
    p.style.setProperty("--dy", `${Math.sin(a) * d}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 750);
  }
}

function SplitTitle() {
  /** Words animate in separate `.w` spans; spaces stay as text nodes (same as HTML data-split). */
  const words: { text: string; grad?: boolean }[] = [
    { text: "We" },
    { text: "build" },
    { text: "and" },
    { text: "run" },
    { text: "PlayZone.", grad: true },
  ];
  let animIndex = 0;
  return (
    <h1>
      {words.map((word, wordIndex) => {
        const idx = animIndex++;
        return (
          <Fragment key={word.text}>
            {wordIndex > 0 ? " " : null}
            <span className="w" style={{ "--i": idx } as React.CSSProperties}>
              {word.grad ? <span className="grad-text grad">{word.text}</span> : word.text}
            </span>
          </Fragment>
        );
      })}
    </h1>
  );
}

function StatCounter({ target, start }: { target: number; start: boolean }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!start || reduce) return;
    const t0 = performance.now();
    const tick = (ts: number) => {
      const p = Math.min((ts - t0) / 1500, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [reduce, start, target]);

  return (
    <strong>
      <span data-n={target}>{value}</span>+
    </strong>
  );
}

function RevealLi({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={ref} className={`rv ${className}`.trim()}>
      {children}
    </li>
  );
}

export function HomePage() {
  const reduce = useReducedMotion();
  const [bootOut, setBootOut] = useState(false);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [xpWidth, setXpWidth] = useState(0);
  const [toasts, setToasts] = useState<{ id: number; head: string; text: string }[]>([]);
  const [hiddenCoins, setHiddenCoins] = useState<Set<number>>(new Set());
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselHold, setCarouselHold] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [contactMsg, setContactMsg] = useState(
    "Send us a message — we reply to the email you enter below.",
  );
  const [contactSending, setContactSending] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  const achievements = useRef<Record<string, boolean>>({});
  const maxScroll = useRef(0);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const swipeX = useRef<number | null>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const policyRef = useRef<HTMLLIElement>(null);

  const [arenaOverlay, setArenaOverlay] = useState(true);
  const [arenaTitle, setArenaTitle] = useState("Ready?");
  const [arenaSub, setArenaSub] = useState("Tap the targets as they appear. Misses break your combo.");
  const [arenaBtn, setArenaBtn] = useState("Start round");
  const [arenaTime, setArenaTime] = useState("15.0");
  const [arenaCombo, setArenaCombo] = useState("x1");
  const [arenaScore, setArenaScore] = useState(0);
  const [arenaBest, setArenaBest] = useState(0);
  const arenaRun = useRef(false);
  const arenaScoreRef = useRef(0);
  const arenaComboRef = useRef(0);
  const arenaLeftRef = useRef(15);
  const arenaTimers = useRef<{ tmr?: ReturnType<typeof setInterval>; spw?: ReturnType<typeof setInterval> }>({});

  const toast = useCallback((head: string, text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, head, text }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3600);
  }, []);

  const unlock = useCallback(
    (key: string, text: string) => {
      if (achievements.current[key]) return;
      achievements.current[key] = true;
      toast("ACHIEVEMENT UNLOCKED", text);
    },
    [toast],
  );

  const addScore = useCallback((n: number) => {
    setScore((s) => s + n);
  }, []);

  const startSite = useCallback(() => {
    setBootOut(true);
    document.body.classList.add("go");
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("js");
    if (reduce) {
      document.body.classList.add("go");
      setBootOut(true);
      return;
    }
    const t = setTimeout(startSite, 1700);
    const onKey = () => startSite();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce, startSite]);

  useEffect(() => {
    try {
      const b = Number(localStorage.getItem("mz_best") || 0);
      setArenaBest(b);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const hb = heroBgRef.current;
      if (!hb) return;
      hb.style.setProperty("--sx", `${e.clientX}px`);
      hb.style.setProperty("--sy", `${e.clientY + window.scrollY}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (p > maxScroll.current) maxScroll.current = p;
      const x = maxScroll.current * 6;
      const l = 1 + Math.min(5, Math.floor(x));
      setXpWidth(l >= 6 ? 100 : (x - Math.floor(x)) * 100);
      setLevel((prev) => {
        if (l > prev) {
          toast("LEVEL UP", `You reached level ${l}`);
          return l;
        }
        return prev;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toast]);

  useEffect(() => {
    if (reduce || carouselHold) return;
    const id = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % GAME_CATEGORIES.length);
    }, 2600);
    return () => clearInterval(id);
  }, [reduce, carouselHold]);

  useEffect(() => {
    const el = carouselRef.current;
    if (el) el.style.setProperty("--glow", GAME_CATEGORIES[carouselIndex].glow);
  }, [carouselIndex]);

  useEffect(() => {
    const ar = arenaRef.current;
    if (!ar) return;
    const io = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0]?.isIntersecting) {
          unlock("explore", "Explorer: you found the arcade");
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(ar);
    return () => io.disconnect();
  }, [unlock]);

  const bumpScoreRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = bumpScoreRef.current;
    if (!el) return;
    el.textContent = String(score).padStart(4, "0");
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }, [score]);

  const onCoinClick = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + 17, r.top + 17, "#ffb020");
    addScore(50);
    unlock("coin", "First coin collected");
    setHiddenCoins((prev) => new Set(prev).add(index));
    setTimeout(() => {
      setHiddenCoins((prev) => {
        const next = new Set(prev);
        next.delete(index);
        return next;
      });
    }, 7000);
  };

  const setArenaHud = (left: number, combo: number, sc: number) => {
    setArenaTime(Math.max(0, left).toFixed(1));
    setArenaCombo(`x${Math.min(5, combo + 1)}`);
    setArenaScore(sc);
  };

  const spawnTarget = useCallback(() => {
    const ar = arenaRef.current;
    if (!ar || !arenaRun.current || ar.querySelectorAll(".tgt").length >= 3) return;

    const btn = document.createElement("button");
    const sz = 52 + Math.random() * 22;
    btn.type = "button";
    btn.className = "tgt";
    btn.setAttribute("aria-label", "Target");
    btn.style.width = `${sz}px`;
    btn.style.height = `${sz}px`;
    btn.style.left = `${4 + Math.random() * (92 - sz / 4)}%`;
    btn.style.top = `${18 + Math.random() * 70}%`;

    const life = window.setTimeout(() => {
      if (btn.parentNode) {
        btn.remove();
        arenaComboRef.current = 0;
        setArenaHud(arenaLeftRef.current, 0, arenaScoreRef.current);
      }
    }, 1150);

    btn.addEventListener("pointerdown", (ev) => {
      ev.stopPropagation();
      if (!arenaRun.current) return;
      clearTimeout(life);
      const r = btn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      arenaScoreRef.current += 10 * Math.min(5, arenaComboRef.current + 1);
      arenaComboRef.current += 1;
      btn.remove();
      setArenaHud(arenaLeftRef.current, arenaComboRef.current, arenaScoreRef.current);
      spawnTarget();
    });

    ar.appendChild(btn);
  }, []);

  const endArena = useCallback(() => {
    arenaRun.current = false;
    clearInterval(arenaTimers.current.tmr);
    clearInterval(arenaTimers.current.spw);
    arenaRef.current?.querySelectorAll(".tgt").forEach((t) => t.remove());
    const sc2 = arenaScoreRef.current;
    addScore(sc2);
    let best = arenaBest;
    if (sc2 > best) {
      best = sc2;
      setArenaBest(best);
      try {
        localStorage.setItem("mz_best", String(best));
      } catch {
        /* ignore */
      }
    }
    setArenaTitle(`${sc2} points`);
    setArenaSub(sc2 >= best && sc2 > 0 ? "New best score!" : `Best: ${best}`);
    setArenaBtn("Play again");
    setArenaOverlay(true);
    unlock("play", "Player One: finished a round");
    if (sc2 >= 200) unlock("sharp", "Sharpshooter: 200+ points");
  }, [addScore, arenaBest, unlock]);

  const startArena = () => {
    setArenaOverlay(false);
    arenaRun.current = true;
    arenaScoreRef.current = 0;
    arenaComboRef.current = 0;
    arenaLeftRef.current = 15;
    setArenaHud(15, 0, 0);
    spawnTarget();
    arenaTimers.current.spw = setInterval(spawnTarget, 520);
    arenaTimers.current.tmr = setInterval(() => {
      arenaLeftRef.current -= 0.1;
      setArenaHud(arenaLeftRef.current, arenaComboRef.current, arenaScoreRef.current);
      if (arenaLeftRef.current <= 0) endArena();
    }, 100);
  };

  const goCarousel = (index: number) => {
    const n = GAME_CATEGORIES.length;
    setCarouselIndex(((index % n) + n) % n);
    setCarouselHold(true);
    setTimeout(() => setCarouselHold(false), 1200);
  };

  const onContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactSending) return;
    const f = e.currentTarget;
    const name = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (f.elements.namedItem("email") as HTMLInputElement).value.trim();
    const subject = (f.elements.namedItem("subject") as HTMLInputElement).value.trim();
    const message = (f.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const website = (f.elements.namedItem("website") as HTMLInputElement).value;

    if (!f.checkValidity() || !name || !message) {
      setContactMsg("Please add your name, a valid email and a message.");
      return;
    }

    if (website.trim()) {
      setContactMsg("Thank you — your message was sent. We will get back to you soon.");
      f.reset();
      return;
    }

    setContactSending(true);
    setContactMsg("Sending…");

    const result = await submitWeb3FormsFromClient({
      name,
      email,
      topic: subject,
      message,
    });

    setContactSending(false);

    if (!result.ok) {
      setContactMsg(result.error);
      return;
    }

    setContactMsg(
      `Thank you — your message was sent to our team at ${CONTACT_EMAIL}. We will reply to the email address you provided.`,
    );
    f.reset();
  };

  useEffect(() => {
    if (!policyOpen) return;
    const close = (e: MouseEvent) => {
      if (policyRef.current && !policyRef.current.contains(e.target as Node)) setPolicyOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPolicyOpen(false);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, [policyOpen]);

  const count = GAME_CATEGORIES.length;

  return (
    <>
      <div
        id="boot"
        role="presentation"
        className={bootOut ? "out" : ""}
        onPointerDown={startSite}
      >
        <div>
          <div className="logo">
            <b>M</b>Mavren
          </div>
          <div className="ld">
            <i />
          </div>
          <div className="ps">PRESS START</div>
        </div>
      </div>

      <div className="hud" aria-hidden="true">
        <span>
          LV <b>{level}</b>
        </span>
        <div className="xp">
          <i style={{ width: `${xpWidth}%` }} />
        </div>
        <span>
          SCORE <b id="sc" ref={bumpScoreRef}>{String(score).padStart(4, "0")}</b>
        </span>
      </div>

      <div className="toasts" id="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <b>{t.head}</b>
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      <div className="hero-top" id="top">
        <div className="fade" aria-hidden="true" />
        <div className="hero-bg" id="hbg" ref={heroBgRef} aria-hidden="true">
          <i className="px" style={{ left: "8%", top: "30%", background: "var(--cy)" }} />
          <i className="px" style={{ left: "90%", top: "22%", background: "var(--pk)", animationDelay: "-3s" }} />
          <i className="px" style={{ left: "78%", top: "70%", background: "var(--vio)", animationDelay: "-5s" }} />
          <i className="px" style={{ left: "15%", top: "75%", background: "var(--pk)", animationDelay: "-7s" }} />
          <i className="px" style={{ left: "50%", top: "12%", background: "#ffb020", animationDelay: "-2s" }} />
        </div>

        {HERO_COINS.map((coin, idx) => (
          <button
            key={idx}
            type="button"
            className={`coin${hiddenCoins.has(idx) ? " got" : ""}`}
            style={coin.style}
            aria-label="Collect coin"
            onClick={(e) => onCoinClick(idx, e)}
          >
            ★
          </button>
        ))}

        <div className="wrap">
          <nav>
            <Link className="logo" href="#top">
              <b>M</b>Mavren
            </Link>
            <ul>
              <li>
                <a href="#playzone">PlayZone</a>
              </li>
              <li>
                <a href="#devices">Devices</a>
              </li>
              <li>
                <a href="#arena">Play</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
              <li className="pol" id="pol" ref={policyRef}>
                <button
                  type="button"
                  className="pol-btn"
                  id="polbtn"
                  aria-expanded={policyOpen}
                  aria-controls="polmenu"
                  onClick={() => setPolicyOpen((o) => !o)}
                >
                  Policies{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="pol-menu" id="polmenu" hidden={!policyOpen}>
                  {POLICIES.map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPolicyOpen(false);
                      }}
                    >
                      <i>
                        {p.href === "/privacy" ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : p.href === "/terms#refund" ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : p.href === "/faq" ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M14 2v6h6M8 13h8M8 17h8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </i>
                      {p.label}
                    </Link>
                  ))}
                </div>
              </li>
            </ul>
          </nav>

          <header className="hero">
            <span className="pill mono">Mavren Technologies Pvt Ltd</span>
            <SplitTitle />
            <p className="lead">
              Mavren develops and operates PlayZone, a world of browser games in your hands. Play instantly. No
              downloads. No limits.
            </p>
            <div className="cta">
              <a className="btn" href={PLAYZONE_URL}>
                Play on PlayZone ↗
              </a>
              <a className="btn line" href="#contact">
                Talk to Mavren
              </a>
            </div>

            <div
              className="cf"
              id="cf3"
              ref={carouselRef}
              role="group"
              aria-label="Game categories"
              onPointerDown={(e) => {
                swipeX.current = e.clientX;
                setCarouselHold(true);
              }}
              onPointerUp={(e) => {
                if (swipeX.current !== null && Math.abs(e.clientX - swipeX.current) > 30) {
                  goCarousel(carouselIndex + (e.clientX < swipeX.current ? 1 : -1));
                }
                swipeX.current = null;
                setTimeout(() => setCarouselHold(false), 1200);
              }}
              onPointerCancel={() => {
                swipeX.current = null;
                setCarouselHold(false);
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setCarouselHold(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setCarouselHold(false);
              }}
            >
              <div className="floor" aria-hidden="true" />
              {GAME_CATEGORIES.map((card, i) => {
                let d = ((i - carouselIndex) % count + count) % count;
                if (d > count / 2) d -= count;
                const ad = Math.abs(d);
                const far = Math.abs(d) > 2;
                const act = d === 0;
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`cc${act ? " act" : ""}${far ? " far" : ""}`}
                    style={
                      {
                        "--c": card.glow,
                        "--d": d,
                        "--ad": ad,
                        background: card.background,
                        zIndex: 10 - ad,
                      } as React.CSSProperties
                    }
                    onClick={() => {
                      if (i === carouselIndex) return;
                      goCarousel(i);
                    }}
                  >
                    <em>{card.num}</em>
                    <i>{card.icon}</i>
                    <span>{card.label}</span>
                    <u>PLAY NOW</u>
                  </button>
                );
              })}
              <div className="dots">
                {GAME_CATEGORIES.map((card, i) => (
                  <button
                    key={card.id}
                    type="button"
                    aria-label={`Show ${card.label}`}
                    className={i === carouselIndex ? "on" : ""}
                    onClick={() => goCarousel(i)}
                  />
                ))}
              </div>
            </div>
          </header>
        </div>
      </div>

      <section id="playzone" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Reveal>
            <h2>
              One product.
              <br />
              <span className="grad">A world of games.</span>
            </h2>
          </Reveal>
          <Reveal className="d1">
            <p className="sub">
              PlayZone brings the best browser games to one place, ready the moment you open it.
            </p>
          </Reveal>
          <Reveal className="d2" onVisible={() => setStatsVisible(true)}>
            <div className="stats">
              <div className="stat">
                <StatCounter target={50} start={statsVisible} />
                <span>Games</span>
              </div>
              <div className="stat">
                <strong>Instant</strong>
                <span>Play</span>
              </div>
              <div className="stat">
                <strong>No</strong>
                <span>Downloads Required</span>
              </div>
              <div className="stat">
                <strong>Premium</strong>
                <span>Experience</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="devices" style={{ paddingTop: 30 }}>
        <div className="wrap dev">
          <Reveal>
            <div className="scr">
              <button
                className="coin"
                style={{ right: "4%", top: "-10px" }}
                type="button"
                aria-label="Collect coin"
                onClick={(e) => onCoinClick(100, e)}
              >
                ★
              </button>
              <span aria-hidden="true" style={{ display: "contents" }}>
                <div className="d lap" />
                <div className="d tab" />
                <div className="d ph" />
              </span>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <h2>Play across all devices.</h2>
            </Reveal>
            <Reveal className="d1">
              <p className="sub">
                Open PlayZone on a phone, tablet or computer and start playing, with nothing to install.
              </p>
            </Reveal>
            <ul className="list">
              <RevealLi className="d1">
                <em>⚡</em>
                <div>
                  <b>Instant play</b>
                  <span>Pick a game and it starts, right in the browser.</span>
                </div>
              </RevealLi>
              <RevealLi className="d2">
                <em>⬇</em>
                <div>
                  <b>No downloads required</b>
                  <span>No app, no storage used, no waiting.</span>
                </div>
              </RevealLi>
              <RevealLi className="d3">
                <em>★</em>
                <div>
                  <b>Premium experience</b>
                  <span>Polished games, a clean look and no limits.</span>
                </div>
              </RevealLi>
            </ul>
          </div>
        </div>
      </section>

      <section id="arena">
        <div className="wrap">
          <Reveal>
            <h2>
              Quick round.
              <br />
              <span className="grad">15 seconds.</span>
            </h2>
          </Reveal>
          <Reveal className="d1">
            <p className="sub">
              A taste of the PlayZone feeling. Hit the targets, keep your combo going and beat your best score.
            </p>
          </Reveal>
          <Reveal className="d2">
            <div
              className="arena"
              id="arenabox"
              ref={arenaRef}
              onPointerDown={() => {
                if (arenaRun.current) {
                  arenaComboRef.current = 0;
                  setArenaHud(arenaLeftRef.current, 0, arenaScoreRef.current);
                }
              }}
            >
              <div className="ar-h">
                <span>
                  TIME <b id="tm">{arenaTime}</b>
                </span>
                <span>
                  COMBO <b id="cb">{arenaCombo}</b>
                </span>
                <span>
                  SCORE <b id="as">{arenaScore}</b>
                </span>
                <span>
                  BEST <b id="bs">{arenaBest}</b>
                </span>
              </div>
              {!arenaOverlay ? null : (
                <div className="ov" id="ov">
                  <h3 id="ovt">{arenaTitle}</h3>
                  <p id="ovp">{arenaSub}</p>
                  <button className="btn" id="go" type="button" onClick={startArena}>
                    {arenaBtn}
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <div className="band">
          <h2>Your next obsession is waiting.</h2>
          <p>Fifty-plus games are one tap away.</p>
          <a className="btn" href={PLAYZONE_URL}>
            Start playing ↗
          </a>
        </div>
      </Reveal>

      <section id="about">
        <div className="wrap split">
          <div>
            <Reveal>
              <h2>The team behind the games.</h2>
            </Reveal>
            <Reveal className="d1">
              <p className="sub">
                Mavren Technologies Pvt Ltd develops and operates PlayZone, from the platform to the experience on your
                screen.
              </p>
            </Reveal>
            <Reveal className="d2">
              <dl className="facts">
                <div>
                  <dt>COMPANY</dt>
                  <dd>Mavren Technologies Pvt Ltd</dd>
                </div>
                <div>
                  <dt>PRODUCT</dt>
                  <dd>PlayZone</dd>
                </div>
                <div>
                  <dt>FOCUS</dt>
                  <dd>Instant browser games</dd>
                </div>
                <div>
                  <dt>WEBSITE</dt>
                  <dd>
                    <a href={PLAYZONE_URL}>playzone.com.pk</a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <Reveal className="d1">
            <div id="contact">
              <form className="contact-form" id="cf" noValidate onSubmit={onContactSubmit}>
                <h3 style={{ fontSize: 28 }}>Contact us</h3>
                <div className="two">
                  <label>
                    Name
                    <input name="name" required autoComplete="name" />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" required autoComplete="email" />
                  </label>
                </div>
                <label>
                  Topic
                  <input name="subject" autoComplete="off" placeholder="e.g. Partnership, support" />
                </label>
                <label>
                  Message
                  <textarea name="message" required />
                </label>
                <label className="hp" aria-hidden="true">
                  Website
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
                <button className="btn" type="submit" disabled={contactSending}>
                  {contactSending ? "Sending…" : "Send message"}
                </button>
                <p className="note" id="msg" role="status">
                  {contactMsg}
                </p>
                <address>
                  <strong>Mavren Technologies Pvt Ltd</strong>
                  <br />
                  Plot# 250, Street# 6,
                  <br />
                  Sector I-9/2, Islamabad, Pakistan
                  <br />
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </address>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site">
        <div className="wrap">
          <span>© 2026 Mavren Technologies Pvt Ltd</span>
          <span>Building PlayZone</span>
        </div>
      </footer>

    </>
  );
}