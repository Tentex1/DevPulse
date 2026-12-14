import { useState } from "react";
import { Card, Button, Select, SelectOption, Switch } from "material/react";
import { createScheme, applyScheme, expressive } from "material/theme";
import type { LanguageCode } from "../types";
import type { TranslationSchema } from "../i18n";

interface SettingsPageProps {
  isDesktop: boolean;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  t: TranslationSchema["settings"];
}

type FontChoice = "JetBrains Mono" | "Geist" | "monospace";

const ACCENT_SEEDS: Array<{ name: string; hex: string }> = [
  { name: "DevPulse Sky", hex: "#38bdf8" },
  { name: "Emerald", hex: "#34d399" },
  { name: "Indigo", hex: "#818cf8" },
];

export default function SettingsPage({ isDesktop, lang, onChangeLang, t }: SettingsPageProps) {
  const [selectedAccent, setSelectedAccent] = useState<string>(() => localStorage.getItem("devpulse_seed") || "#38bdf8");
  const [fontFamily, setFontFamily] = useState<FontChoice>("JetBrains Mono");
  const [fontSize, setFontSize] = useState<number>(14);
  const [compactMode, setCompactMode] = useState<boolean>(true);
  const [clearedMsg, setClearedMsg] = useState<boolean>(false);

  const handleAccentChange = (hex: string): void => {
    setSelectedAccent(hex);
    localStorage.setItem("devpulse_seed", hex);
    const scheme = createScheme(hex, {
      variant: expressive,
      mode: "dark",
    });
    applyScheme(scheme);
  };

  const handleExport = (): void => {
    const config = {
      language: lang,
      themeAccent: selectedAccent,
      fontFamily,
      fontSize,
      compactMode,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "devpulse-workspace-config.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const langChoices: Array<{ code: LanguageCode; label: string }> = [
    { code: "tr", label: "🇹🇷 Türkçe" },
    { code: "en", label: "🇬🇧 English" },
    { code: "ru", label: "🇷🇺 Русский" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "1050px" }}>
      <div>
        <div className="micro-label">{t.subtitle}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "4px" }}>
          <h1 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.title}</h1>
          <span className={`m3-pill ${isDesktop ? "secondary" : "primary"}`}>
            {isDesktop ? t.desktopEnv : t.webEnv}
          </span>
        </div>
      </div>

      <Card variant="filled">
        <div className="card-body-pad">
          <div className="row-between">
            <div>
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.appearanceTitle}</h3>
              <span className="micro-label">{t.appearanceDesc}</span>
            </div>
            <span className="m3-pill">MOD: 01</span>
          </div>

          <div className="row-between" style={{ padding: "8px 0" }}>
            <div>
              <strong>{t.languageTitle}</strong>
              <div className="micro-label">{t.languageDesc}</div>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {langChoices.map((choice) => (
                <Button
                  key={choice.code}
                  variant={lang === choice.code ? "filled" : "tonal"}
                  size="s"
                  onClick={() => onChangeLang(choice.code)}
                >
                  {choice.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="row-between" style={{ padding: "8px 0" }}>
            <div>
              <strong>{t.accentTitle}</strong>
              <div className="micro-label">{t.accentDesc}</div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              {ACCENT_SEEDS.map((acc) => (
                <button
                  key={acc.hex}
                  title={acc.name}
                  className={`accent-swatch ${selectedAccent === acc.hex ? "active" : ""}`}
                  style={{ backgroundColor: acc.hex }}
                  onClick={() => handleAccentChange(acc.hex)}
                />
              ))}
            </div>
          </div>

          <div className="settings-2col">
            <Card variant="outlined">
              <div className="card-body-pad">
                <Select
                  variant="outlined"
                  label={t.fontFamily}
                  value={fontFamily}
                  onChange={(event) => setFontFamily(event.detail.value as FontChoice)}
                >
                  <SelectOption value="JetBrains Mono">JetBrains Mono</SelectOption>
                  <SelectOption value="Geist">Geist</SelectOption>
                  <SelectOption value="monospace">System Monospace</SelectOption>
                </Select>
                <div className="code-surface" style={{ fontFamily, fontSize: `${fontSize}px` }}>
                  const devpulse = &lt;T&gt;(cfg: T): Module =&gt; cfg;
                </div>
              </div>
            </Card>

            <Card variant="outlined">
              <div className="card-body-pad">
                <strong>{t.fontScaling}</strong>
                <span className="micro-label">{t.fontScalingDesc}</span>
                <div className="row-between" style={{ marginTop: "8px" }}>
                  <Button variant="tonal" size="s" onClick={() => setFontSize((s) => Math.max(10, s - 1))}>−</Button>
                  <strong style={{ fontSize: "20px", fontFamily: "var(--font-headline)" }}>{fontSize} px</strong>
                  <Button variant="tonal" size="s" onClick={() => setFontSize((s) => Math.min(22, s + 1))}>+</Button>
                </div>
              </div>
            </Card>
          </div>

          <Switch checked={compactMode} onChange={(event) => setCompactMode(event.detail.checked)}>
            {t.compactDensity}
          </Switch>
        </div>
      </Card>

      <Card variant="filled">
        <div className="card-body-pad">
          <div className="row-between">
            <div>
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.capabilitiesTitle}</h3>
              <span className="micro-label">{t.capabilitiesDesc}</span>
            </div>
            <span className="m3-pill">MOD: 02</span>
          </div>

          <table className="matrix-table">
            <thead>
              <tr>
                <th>{t.colModule}</th>
                <th>{t.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t.modCrossPlatform}</td>
                <td><span className="m3-pill secondary">{t.statusCrossActive}</span></td>
              </tr>
              <tr>
                <td>{t.modResource}</td>
                <td>
                  <span className={`m3-pill ${isDesktop ? "secondary" : "error"}`}>
                    {isDesktop ? t.statusDesktopActive : t.statusLocked}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card variant="filled">
        <div className="card-body-pad">
          <div className="row-between">
            <div>
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.dataStorageTitle}</h3>
              <span className="micro-label">{t.dataStorageDesc}</span>
            </div>
            <span className="m3-pill">MOD: 03</span>
          </div>

          <div className="row-between">
            <Button variant="tonal" size="s" onClick={handleExport}>{t.exportJson}</Button>
            <Button
              variant="outlined"
              size="s"
              onClick={() => {
                localStorage.clear();
                setClearedMsg(true);
                setTimeout(() => setClearedMsg(false), 2000);
              }}
            >
              {clearedMsg ? t.cacheCleared : t.clearCache}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}