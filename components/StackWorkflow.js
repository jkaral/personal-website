"use client";

// The "Stack & Workflow" section on the work ethic page. Its words live in content/stack.js.

import { Fragment, useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const lines = {
  gear: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM12 5V2M12 22v-3M19 12h3M2 12h3M17 7l2-2M5 19l2-2M17 17l2 2M5 5l2 2",
  braces: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1",
  window: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 9h18M6.5 6.5h.01M9.5 6.5h.01",
  slash: "M19 8.5A8 8 0 1 1 15.5 5M8.5 15.5L20 4",
  plug: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7ZM12 17v5",
  terminal: "M12 19h8M4 17l6-6-6-6",
  code: "M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16",
  brush: "M4 4h16v5H4zM12 9v4M10 13h4v7h-4z",
  layers: "M12 3l9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5",
  layout: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM3 9h18M9 21V9",
  hexagon: "M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z",
  network: "M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM10.8 7.7l-4.6 8.6M13.2 7.7l4.6 8.6M7.5 18.5h9",
};

function Glyph({ it, size = 22 }) {
  if (it.icon) return <span className={`sw-glyph ${it.fullColor ? "full" : ""}`} style={{ width: size, height: size, "--icon": `url(${it.icon})`, ...(it.color ? { "--tint": it.color } : {}) }} aria-hidden="true" />;
  if (it.glyph) return <Icon name={it.glyph} size={size} />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={it.color || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={lines[it.line]} /></svg>
  );
}

const num = (n) => String(n).padStart(2, "0");

// a point on the loop, in degrees clockwise from the top (rounded so server and browser match)
const at = (deg) => [Math.sin((deg * Math.PI) / 180) * 100, -Math.cos((deg * Math.PI) / 180) * 100].map((v) => v.toFixed(2)).join(" ");
// the four arrows, in the gaps between the cards
const arcs = [[35, 64], [116, 144], [215, 244], [296, 324]];

function Factory({ factory, items }) {
  return (
    <div className="sw-factory">
      <div className="sw-factory-text">
        <h3>{factory.title}</h3>
        {factory.text.map((t) => <p key={t}>{t}</p>)}
      </div>
      <div className="sw-loop">
        <svg viewBox="-100 -100 200 200" aria-hidden="true">
          <defs>
            <marker id="sw-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          {arcs.map(([from, to]) => <path key={from} d={`M${at(from)}A100 100 0 0 1 ${at(to)}`} markerEnd="url(#sw-arrow)" />)}
        </svg>
        <p className="sw-me">{factory.center}</p>
        <ol>
          {factory.steps.map((st) => (
            <li key={st.does}>
              <Glyph it={items.find((it) => it.name === st.who)} size={20} />
              <strong>{st.does}</strong>
              <span className="sw-role">{st.who}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function StackWorkflow({ items, factory }) {
  const kinds = [...new Set(items.map((it) => it.kind))];
  const [filter, setFilter] = useState(kinds[0]);
  const [picked, setPicked] = useState(items[0].name); // null = everything closed
  const shown = items.filter((it) => it.kind === filter);
  const plain = !shown[0].blurb; // tools and hardware: nothing to open

  // the filter highlight is one pill that slides to the chosen button
  const bar = useRef(null);
  const [pill, setPill] = useState(null);
  useEffect(() => {
    const el = bar.current;
    const measure = () => {
      const b = el.querySelector('[aria-pressed="true"]');
      setPill({ width: b.offsetWidth, transform: `translateX(${b.offsetLeft}px)` });
    };
    measure();
    const ro = new ResizeObserver(measure); // fonts loading, window resizing
    [el, ...el.querySelectorAll("button")].forEach((n) => ro.observe(n));
    return () => ro.disconnect();
  }, [filter]);

  const choose = (k, button) => {
    // small screens: slide the bar along so the chosen filter is fully in view
    const el = bar.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: button.offsetLeft - (el.clientWidth - button.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
    setFilter(k);
    setPicked(items.find((it) => it.kind === k).name); // open the first one
  };

  return (
    <div className="sw" id="stack">
      <div className="sw-head">
        <div>
          <h2 className="section-title">Stack &amp; Workflow</h2>
          <p className="sw-intro">What I build with, how I&apos;ve used it, and where.</p>
        </div>
        <div className={`sw-filters ${pill ? "ready" : ""}`} ref={bar} role="group" aria-label="Filter the stack">
          {pill && <span className="sw-pill" style={pill} aria-hidden="true" />}
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={(e) => choose(k, e.currentTarget)}>
              {k} <span>{items.filter((it) => it.kind === k).length}</span>
            </button>
          ))}
        </div>
      </div>
      {filter === "Tools" && <Factory factory={factory} items={items} />}
      {/* The drawer follows its tile in the markup and spans the full row. The grid is "dense", so the
          rest of the tile's row fills in first and the drawer lands right under it at any width. */}
      <div className={`sw-grid ${plain ? "plain" : ""}`}>
        {shown.map((it, i) => {
          if (plain)
            return (
              <div key={it.name} className="sw-tile">
                <span className="sw-tile-top"><Glyph it={it} /><span className="sw-num">{num(i + 1)}</span></span>
                <span><span className="sw-role">{it.role}</span><strong>{it.name}</strong></span>
              </div>
            );
          const open = it.name === picked;
          return (
            <Fragment key={it.name}>
              <button type="button" className="sw-tile" aria-expanded={open} aria-controls={open ? "sw-drawer" : undefined} onClick={() => setPicked(open ? null : it.name)}>
                <span className="sw-tile-top"><Glyph it={it} /><span className="sw-num">{num(i + 1)}</span></span>
                <span><span className="sw-role">{it.role}</span><strong>{it.name}</strong></span>
              </button>
              {open && (
                <div className="sw-drawer" id="sw-drawer" role="region" aria-label={`How I use ${it.name}`}>
                  <p>{it.blurb}</p>
                  <ul aria-label="Used in">
                    {it.projects.map((p) => (
                      <li key={p.title}>
                        <a href={p.url} target="_blank" rel="noreferrer">
                          <span><strong>{p.title}</strong><span className="sw-role">{p.note}</span></span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
