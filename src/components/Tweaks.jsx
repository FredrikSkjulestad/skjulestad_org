"use client";

import { useEffect, useState } from "react";

export default function Tweaks({ state, setState }) {
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === "__activate_edit_mode") setEditMode(true);
      if (d.type === "__deactivate_edit_mode") setEditMode(false);
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  if (!editMode) return null;

  const persist = (partial) => {
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: partial }, "*");
  };

  const update = (k, v) => {
    setState((s) => ({ ...s, [k]: v }));
    persist({ [k]: v });
  };

  const hues = [
    { name: "Amber", v: 70 },
    { name: "Sage", v: 140 },
    { name: "Terracotta", v: 30 },
    { name: "Steel", v: 260 },
    { name: "Bone", v: 85 },
  ];

  return (
    <div className="tweaks">
      <div className="tweaks-head">
        <span>Tweaks</span>
        <span style={{ color: "var(--muted-2)" }}>live</span>
      </div>

      <label>
        <span className="label">Accent hue</span>
        <div className="swatch-row">
          {hues.map((h) => (
            <div
              key={h.v}
              className={`swatch ${state.hue === h.v ? "active" : ""}`}
              title={h.name}
              style={{ background: `oklch(0.78 0.13 ${h.v})` }}
              onClick={() => update("hue", h.v)}
            />
          ))}
        </div>
      </label>

      <label>
        <span className="label">Background</span>
        <div className="swatch-row">
          <div className={`swatch ${state.bg === "#0b0b0c" ? "active" : ""}`} style={{ background: "#0b0b0c" }} onClick={() => update("bg", "#0b0b0c")} title="Warm near-black" />
          <div className={`swatch ${state.bg === "#000000" ? "active" : ""}`} style={{ background: "#000000" }} onClick={() => update("bg", "#000000")} title="True black" />
          <div className={`swatch ${state.bg === "#0e0f11" ? "active" : ""}`} style={{ background: "#0e0f11" }} onClick={() => update("bg", "#0e0f11")} title="Cool near-black" />
        </div>
      </label>

      <label>
        <span className="label">Ambient orb</span>
        <div className={`toggle ${state.ambient ? "on" : ""}`} onClick={() => update("ambient", !state.ambient)} />
      </label>

      {state.ambient && (
        <label style={{ flexDirection: "column", alignItems: "stretch", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="label">Orb intensity</span>
            <span className="label" style={{ color: "var(--fg-soft)" }}>{Math.round(state.orbIntensity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0" max="3" step="0.05"
            value={state.orbIntensity}
            onChange={(e) => update("orbIntensity", parseFloat(e.target.value))}
            style={{
              width: "100%",
              accentColor: "var(--accent)",
              background: "transparent",
            }}
          />
        </label>
      )}

      <label>
        <span className="label">Grain overlay</span>
        <div className={`toggle ${state.grain ? "on" : ""}`} onClick={() => update("grain", !state.grain)} />
      </label>

      <label>
        <span className="label">Display font</span>
        <div style={{ display: "flex", gap: 6 }}>
          {[
            ["Serif", '"Instrument Serif", serif'],
            ["Sans", '"Inter", sans-serif'],
          ].map(([lbl, ff]) => (
            <button
              key={lbl}
              onClick={() => update("serif", ff)}
              style={{
                padding: "5px 10px", borderRadius: 5,
                border: "1px solid var(--hairline)",
                fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: "0.06em",
                color: state.serif === ff ? "var(--fg)" : "var(--muted)",
                background: state.serif === ff ? "rgba(255,255,255,0.04)" : "transparent",
              }}
            >{lbl}</button>
          ))}
        </div>
      </label>
    </div>
  );
}
