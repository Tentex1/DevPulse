import { useState, useEffect } from "react";
import { Card, Button, Chips, Chip, TextField, IconButton } from "material/react";
import type { TranslationSchema } from "../i18n";
import { COPY_ICON, REFRESH_ICON } from "../components/Icons";

interface DevUtilsPageProps {
  t: TranslationSchema["devUtils"];
}

type ToolKey = "json" | "base64" | "uuid" | "jwt" | "regex";

function toBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

export default function DevUtilsPage({ t }: DevUtilsPageProps) {
  const [activeTool, setActiveTool] = useState<ToolKey>("json");
  const [rawJson, setRawJson] = useState<string>("");
  const [formattedJson, setFormattedJson] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(true);

  const [uuid, setUuid] = useState<string>("");
  const [epoch, setEpoch] = useState<number>(() => Math.floor(Date.now() / 1000));
  const [hashInput, setHashInput] = useState<string>("");
  const [sha256, setSha256] = useState<string>("");
  const [base64Text, setBase64Text] = useState<string>("");

  useEffect(() => {
    if (!rawJson.trim()) {
      setFormattedJson("");
      setIsValid(true);
      return;
    }
    try {
      const parsed: unknown = JSON.parse(rawJson);
      setFormattedJson(JSON.stringify(parsed, null, 2));
      setIsValid(true);
    } catch {
      setFormattedJson("");
      setIsValid(false);
    }
  }, [rawJson]);

  useEffect(() => {
    if (!hashInput) {
      setSha256("");
      return;
    }
    let cancelled = false;
    async function computeHash(): Promise<void> {
      try {
        const data = new TextEncoder().encode(hashInput);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        if (!cancelled) {
          setSha256(hashArray.map((b) => b.toString(16).padStart(2, "0")).join(""));
        }
      } catch {
        // Fallback
      }
    }
    void computeHash();
    return () => {
      cancelled = true;
    };
  }, [hashInput]);

  const handleMinify = (): void => {
    if (!rawJson.trim()) return;
    try {
      const parsed: unknown = JSON.parse(rawJson);
      setFormattedJson(JSON.stringify(parsed));
    } catch {
      setIsValid(false);
    }
  };

  const tools: Array<{ key: ToolKey; label: string }> = [
    { key: "json", label: t.tools.json },
    { key: "base64", label: t.tools.base64 },
    { key: "uuid", label: t.tools.uuid },
    { key: "jwt", label: t.tools.jwt },
    { key: "regex", label: t.tools.regex },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div className="row-between">
        <Chips
          value={activeTool}
          selection="single"
          ariaLabel="Dev tools"
          onChange={(event) => {
            const val = event.detail.value as ToolKey;
            if (val) setActiveTool(val);
          }}
        >
          {tools.map((tool) => (
            <Chip key={tool.key} value={tool.key} variant="filter">{tool.label}</Chip>
          ))}
        </Chips>
        <span className="m3-pill secondary">● {t.zeroLatency}</span>
      </div>

      {activeTool === "json" ? (
        <section className="json-split">
          <Card variant="filled">
            <div className="card-body-pad">
              <div className="row-between">
                <strong>{t.rawInputJson}</strong>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <span className="m3-pill">{new Blob([rawJson]).size} {t.bytes}</span>
                  <Button variant="text" size="xs" onClick={() => setRawJson("")}>{t.clear}</Button>
                </div>
              </div>
              <textarea
                className="code-editor-textarea"
                placeholder={t.jsonPlaceholder}
                value={rawJson}
                onChange={(e) => setRawJson(e.target.value)}
              />
              <div className="row-between">
                <span className="micro-label">{t.indentInfo}</span>
                <span className="micro-label">{t.autoParse}</span>
              </div>
            </div>
          </Card>

          <Card variant="filled">
            <div className="card-body-pad">
              <div className="row-between">
                <span className={`m3-pill ${!rawJson ? "" : isValid ? "secondary" : "error"}`}>
                  {!rawJson ? t.waitingInput : isValid ? t.validJson : t.syntaxError}
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <Button variant="tonal" size="xs" onClick={handleMinify}>{t.minify}</Button>
                  <Button
                    variant="filled"
                    size="xs"
                    icon={COPY_ICON}
                    onClick={() => { if (formattedJson) void navigator.clipboard.writeText(formattedJson); }}
                  >
                    {t.copyFormatted}
                  </Button>
                </div>
              </div>
              <pre className="code-surface" style={{ minHeight: "300px", margin: 0 }}>
                {formattedJson || t.outputPlaceholder}
              </pre>
              <div className="row-between">
                <span className="micro-label">{t.standard}</span>
                <span className="micro-label">{t.ready}</span>
              </div>
            </div>
          </Card>
        </section>
      ) : (
        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.tools[activeTool]}</h3>
              <span className="m3-pill primary">{t.interactiveEngine}</span>
            </div>
            <TextField
              variant="outlined"
              label={t.transformPlaceholder}
              value={base64Text}
              onInput={(event) => setBase64Text(event.detail.value)}
            />
            <div className="code-surface">
              {base64Text ? toBase64Utf8(base64Text) : t.transformOutputPlaceholder}
            </div>
          </div>
        </Card>
      )}

      <section className="stats-grid">
        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <strong>{t.uuidGen}</strong>
              <span className="m3-pill secondary">RFC-4122</span>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <TextField variant="outlined" label={t.uuidPlaceholder} value={uuid} readonly />
              </div>
              <IconButton icon={REFRESH_ICON} ariaLabel="Generate" variant="tonal" onClick={() => setUuid(crypto.randomUUID())} />
            </div>
            <div className="row-between">
              <span className="micro-label">{t.randomBits}</span>
              <Button variant="tonal" size="xs" icon={COPY_ICON} onClick={() => { if (uuid) void navigator.clipboard.writeText(uuid); }}>
                {t.copy}
              </Button>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <strong>{t.timestampConv}</strong>
              <span className="m3-pill primary">{t.realTimeClock}</span>
            </div>
            <div className="row-between">
              <span className="micro-label">{t.unixEpoch}</span>
              <strong style={{ fontFamily: "var(--font-mono)" }}>{epoch}</strong>
            </div>
            <div className="row-between">
              <span className="micro-label">{t.utc}</span>
              <span style={{ fontFamily: "var(--font-mono)" }}>
                {new Date(epoch * 1000).toISOString().replace("T", " ").slice(0, 19)}
              </span>
            </div>
            <div className="row-between">
              <span className="micro-label">ISO-8601</span>
              <Button
                variant="tonal"
                size="xs"
                icon={COPY_ICON}
                onClick={() => {
                  const now = Math.floor(Date.now() / 1000);
                  setEpoch(now);
                  void navigator.clipboard.writeText(String(now));
                }}
              >
                {t.copyEpoch}
              </Button>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <strong>{t.sha256Hash}</strong>
              <span className="m3-pill">{t.digest256}</span>
            </div>
            <TextField
              variant="outlined"
              label={t.hashPlaceholder}
              value={hashInput}
              onInput={(event) => setHashInput(event.detail.value)}
            />
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", wordBreak: "break-all" }}>
              {sha256 || t.hashOutputPlaceholder}
            </div>
            <div className="row-between">
              <span className="micro-label">Subtle-Crypto API</span>
              <Button variant="tonal" size="xs" icon={COPY_ICON} onClick={() => { if (sha256) void navigator.clipboard.writeText(sha256); }}>
                {t.copyHash}
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}