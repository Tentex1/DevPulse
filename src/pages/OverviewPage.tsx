import { useState, useEffect, type Dispatch, type SetStateAction, type FormEvent } from "react";
import { Card, Button, Chips, Chip, TextField, Progress, IconButton, Checkbox } from "material/react";
import type { Snippet, FocusTask, CodeLanguage } from "../types";
import type { TranslationSchema } from "../i18n";
import { ADD_ICON, COPY_ICON, REFRESH_ICON } from "../components/Icons";

interface OverviewPageProps {
  snippets: Snippet[];
  tasks: FocusTask[];
  setTasks: Dispatch<SetStateAction<FocusTask[]>>;
  isDesktop: boolean;
  onGoToCodeBlocks: () => void;
  t: TranslationSchema["overview"];
}

type FocusKey = "pomodoro" | "shortBreak" | "longBreak" | "deepSprint";
type FilterTab = "All" | CodeLanguage;

function toBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

export default function OverviewPage({
  snippets,
  tasks,
  setTasks,
  isDesktop,
  onGoToCodeBlocks,
  t,
}: OverviewPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const [filterText, setFilterText] = useState<string>("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const [uuid, setUuid] = useState<string>("");
  const [jsonInput, setJsonInput] = useState<string>("");
  const [jsonValid, setJsonValid] = useState<boolean>(true);
  const [base64In, setBase64In] = useState<string>("");
  const [base64Out, setBase64Out] = useState<string>("");
  const [unixTime, setUnixTime] = useState<number>(() => Math.floor(Date.now() / 1000));

  const [focusKey, setFocusKey] = useState<FocusKey>("pomodoro");
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const formatTime = (sec: number): string => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m} : ${s}`;
  };

  const handleFormatJson = (minify = false): void => {
    if (!jsonInput.trim()) return;
    try {
      const parsed: unknown = JSON.parse(jsonInput);
      setJsonInput(minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2));
      setJsonValid(true);
    } catch {
      setJsonValid(false);
    }
  };

  const handleBase64Encode = (): void => {
    try {
      setBase64Out(toBase64Utf8(base64In));
    } catch {
      setBase64Out("Error!");
    }
  };

  const addQuickTask = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), badge: "TASK", title: newTaskTitle.trim(), done: false },
      ...prev,
    ]);
    setNewTaskTitle("");
  };

  const toggleObjective = (id: number): void => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const selectFocusMode = (key: FocusKey, mins: number): void => {
    setFocusKey(key);
    setIsRunning(false);
    setSecondsLeft(mins * 60);
  };

  const filteredSnippets = snippets.filter((s) => {
    const matchTab = activeFilter === "All" || s.lang === activeFilter;
    const matchText = s.title.toLowerCase().includes(filterText.toLowerCase());
    return matchTab && matchText;
  });

  const completedTasks = tasks.filter((task) => task.done).length;
  const sprintPercent = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const activeTarget = tasks.find((task) => !task.done);

  const filterTabs: FilterTab[] = ["All", "C#", "Rust", "TypeScript", "Python", "SQL"];
  const focusModes: Array<{ key: FocusKey; label: string; mins: number }> = [
    { key: "pomodoro", label: t.pomodoro, mins: 25 },
    { key: "shortBreak", label: t.shortBreak, mins: 5 },
    { key: "longBreak", label: t.longBreak, mins: 15 },
    { key: "deepSprint", label: t.deepSprint, mins: 50 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <section className="stats-grid">
        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.inventory}</span>
              <span className="m3-pill">{snippets.length} {t.stored}</span>
            </div>
            <div className="stat-big">
              {snippets.length} <span className="micro-label">{t.activeSnippets}</span>
            </div>
            <span className="micro-label">{snippets.length === 0 ? t.noLangData : t.savedReady}</span>
            <div className="row-between" style={{ marginTop: "6px" }}>
              <span className="micro-label">{t.storageLocal}</span>
              <Button variant="tonal" size="s" icon={ADD_ICON} onClick={onGoToCodeBlocks}>
                {t.newSnippet}
              </Button>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.flowEngine}</span>
              <span className="m3-pill primary">{isRunning ? t.running : t.standby}</span>
            </div>
            <div className="stat-big" style={{ color: "var(--mtrl-sys-color-primary)" }}>
              {formatTime(secondsLeft)} <span className="micro-label">{t.remaining}</span>
            </div>
            <span className="micro-label">{activeTarget ? activeTarget.title : t.noActiveTarget}</span>
            <Progress value={sprintPercent} ariaLabel={t.sprintCompleted} />
            <div className="row-between">
              <span className="micro-label">{t.sprintCompleted}: {sprintPercent}%</span>
              <span className="micro-label">{completedTasks}/{tasks.length} {t.tasks}</span>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.detectedRuntime}</span>
              <span className={`m3-pill ${isDesktop ? "secondary" : "primary"}`}>
                {isDesktop ? t.desktop : t.web}
              </span>
            </div>
            <div className="row-between">
              <span className="micro-label">{t.host}</span>
              <span>{isDesktop ? t.tauriWebView : t.browserSandbox}</span>
            </div>
            <div className="row-between">
              <span className="micro-label">{t.resourceMonitor}</span>
              <span className={`m3-pill ${isDesktop ? "secondary" : "error"}`}>
                {isDesktop ? t.enabled : t.desktopOnly}
              </span>
            </div>
            <div className="row-between">
              <span className="micro-label">{t.localStorage}</span>
              <span>{t.ready}</span>
            </div>
          </div>
        </Card>
      </section>

      <Card variant="filled">
        <div className="card-body-pad" style={{ padding: "12px 16px" }}>
          <div className="row-between">
            <Chips
              value={activeFilter}
              selection="single"
              ariaLabel="Snippet filter"
              onChange={(event) => setActiveFilter((event.detail.value || "All") as FilterTab)}
            >
              {filterTabs.map((tab) => (
                <Chip key={tab} value={tab} variant="filter">
                  {tab === "All" ? `${t.allSnippets} (${snippets.length})` : tab}
                </Chip>
              ))}
            </Chips>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <TextField
                variant="outlined"
                label={t.filterPlaceholder}
                value={filterText}
                onInput={(event) => setFilterText(event.detail.value)}
              />
              <Button variant="filled" size="s" icon={ADD_ICON} onClick={onGoToCodeBlocks}>
                {t.create}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <section className="workspace-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {filteredSnippets.length === 0 ? (
            <Card variant="filled">
              <div className="card-body-pad">
                <div className="empty-box">
                  <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.noSnippetsTitle}</h3>
                  <p style={{ margin: 0 }}>{t.noSnippetsDesc}</p>
                  <Button variant="filled" size="s" icon={ADD_ICON} onClick={onGoToCodeBlocks}>
                    {t.addCodeBlock}
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            filteredSnippets.map((item) => (
              <Card key={item.id} variant="filled">
                <div className="card-body-pad">
                  <div className="row-between">
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                      <strong style={{ fontSize: "16px", fontFamily: "var(--font-headline)" }}>{item.title}</strong>
                      <span className="m3-pill secondary">{item.lang}</span>
                    </div>
                    <Button
                      variant="tonal"
                      size="xs"
                      icon={COPY_ICON}
                      onClick={() => {
                        void navigator.clipboard.writeText(item.code);
                        setCopiedId(item.id);
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                    >
                      {copiedId === item.id ? "✓" : t.copy}
                    </Button>
                  </div>
                  <div className="code-surface">
                    {item.code.split("\n").map((line, idx) => (
                      <div key={idx} className="code-line">
                        <span className="line-num">{idx + 1}</span>
                        <span>{line || " "}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.utilityMatrix}</h3>
              <span className="micro-label">{t.clientEngine}</span>
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <TextField variant="outlined" label={t.uuidGen} value={uuid} readonly />
              </div>
              <IconButton icon={REFRESH_ICON} ariaLabel="Generate UUID" variant="tonal" onClick={() => setUuid(crypto.randomUUID())} />
              <IconButton
                icon={COPY_ICON}
                ariaLabel={t.copy}
                variant="filled"
                onClick={() => { if (uuid) void navigator.clipboard.writeText(uuid); }}
              />
            </div>

            <div className="row-between">
              <span className="micro-label">{t.jsonProcessor}</span>
              <span className={`m3-pill ${!jsonInput ? "" : jsonValid ? "secondary" : "error"}`}>
                {jsonInput ? (jsonValid ? t.valid : t.invalidJson) : t.empty}
              </span>
            </div>
            <textarea
              className="code-editor-textarea"
              style={{ minHeight: "100px" }}
              placeholder={t.jsonPlaceholder}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
            />
            <div className="row-between">
              <div style={{ display: "flex", gap: "8px" }}>
                <Button variant="tonal" size="xs" onClick={() => handleFormatJson(false)}>{t.format}</Button>
                <Button variant="tonal" size="xs" onClick={() => handleFormatJson(true)}>{t.minify}</Button>
              </div>
              <Button
                variant="text"
                size="xs"
                icon={COPY_ICON}
                onClick={() => { if (jsonInput) void navigator.clipboard.writeText(jsonInput); }}
              >
                {t.copy}
              </Button>
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <TextField
                  variant="outlined"
                  label={t.base64Codec}
                  value={base64In}
                  onInput={(event) => setBase64In(event.detail.value)}
                />
              </div>
              <Button variant="tonal" size="s" onClick={handleBase64Encode}>{t.run}</Button>
            </div>
            <TextField variant="filled" label={t.modeEncode} value={base64Out} readonly />

            <div className="row-between">
              <div>
                <div className="micro-label">{t.unixTimestamp}</div>
                <strong style={{ fontFamily: "var(--font-mono)" }}>{unixTime}</strong>
              </div>
              <Button variant="tonal" size="s" onClick={() => setUnixTime(Math.floor(Date.now() / 1000))}>
                {t.now}
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section className="bottom-grid">
        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.focuserStudio}</h3>
              <span className="m3-pill">{isRunning ? t.active : t.idle}</span>
            </div>

            <Chips
              value={focusKey}
              selection="single"
              ariaLabel="Focus timer modes"
              onChange={(event) => {
                const found = focusModes.find((m) => m.key === event.detail.value);
                if (found) selectFocusMode(found.key, found.mins);
              }}
            >
              {focusModes.map((m) => (
                <Chip key={m.key} value={m.key} variant="filter">{m.label}</Chip>
              ))}
            </Chips>

            <div className="row-between" style={{ padding: "12px 0" }}>
              <div>
                <div className="stat-big">{formatTime(secondsLeft)}</div>
                <div className="micro-label">
                  {activeTarget ? `${t.targetPrefix}: ${activeTarget.title}` : t.noTargetSelected}
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <Button variant="filled" onClick={() => setIsRunning(!isRunning)}>
                  {isRunning ? t.pause : t.startSession}
                </Button>
                <IconButton
                  icon={REFRESH_ICON}
                  ariaLabel="Reset"
                  variant="tonal"
                  onClick={() => { setIsRunning(false); setSecondsLeft(25 * 60); }}
                />
              </div>
            </div>

            <form onSubmit={addQuickTask} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <TextField
                  variant="outlined"
                  label={t.addObjectivePlaceholder}
                  value={newTaskTitle}
                  onInput={(event) => setNewTaskTitle(event.detail.value)}
                />
              </div>
              <Button type="submit" variant="tonal" size="s">{t.add}</Button>
            </form>

            {tasks.length === 0 ? (
              <span className="micro-label">{t.noObjectives}</span>
            ) : (
              tasks.map((obj) => (
                <Checkbox key={obj.id} checked={obj.done} onChange={() => toggleObjective(obj.id)}>
                  {obj.title}
                </Checkbox>
              ))
            )}
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.systemTelemetry}</h3>
              <span className={`m3-pill ${isDesktop ? "secondary" : "error"}`}>
                {isDesktop ? t.desktopActive : t.desktopOnlyBadge}
              </span>
            </div>

            {!isDesktop ? (
              <div className="empty-box">
                <strong>{t.desktopOnlyMsg}</strong>
                <span>{t.desktopOnlySub}</span>
              </div>
            ) : (
              <>
                <div className="settings-2col">
                  <Card variant="outlined">
                    <div className="card-body-pad">
                      <span className="micro-label">{t.cpuLoad}</span>
                      <div className="stat-big">0.0%</div>
                      <span className="micro-label">{t.rustSysinfoReady}</span>
                    </div>
                  </Card>
                  <Card variant="outlined">
                    <div className="card-body-pad">
                      <span className="micro-label">{t.memoryHeap}</span>
                      <div className="stat-big">0.0 GB</div>
                      <Progress value={0} ariaLabel={t.memoryHeap} />
                    </div>
                  </Card>
                </div>
                <div className="empty-box">{t.tauriDetectedMsg}</div>
              </>
            )}
          </div>
        </Card>
      </section>
    </div>
  );
}