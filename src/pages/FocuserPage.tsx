import { useState, useEffect, type Dispatch, type SetStateAction, type FormEvent } from "react";
import { Card, Button, Chips, Chip, TextField, Checkbox, Progress, IconButton } from "material/react";
import type { FocusTask } from "../types";
import type { TranslationSchema } from "../i18n";
import { ADD_ICON, DELETE_ICON, REFRESH_ICON } from "../components/Icons";

interface FocuserPageProps {
  tasks: FocusTask[];
  setTasks: Dispatch<SetStateAction<FocusTask[]>>;
  t: TranslationSchema["focuser"];
}

type FocusModeKey = "deep" | "pomodoro" | "short" | "long";

export default function FocuserPage({ tasks, setTasks, t }: FocuserPageProps) {
  const [modeKey, setModeKey] = useState<FocusModeKey>("pomodoro");
  const [totalSeconds, setTotalSeconds] = useState<number>(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [dnd, setDnd] = useState<boolean>(true);

  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");
  const [newTaskTag, setNewTaskTag] = useState<string>("");

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  const selectMode = (key: FocusModeKey, mins: number): void => {
    setModeKey(key);
    setRunning(false);
    setTotalSeconds(mins * 60);
    setSecondsLeft(mins * 60);
  };

  const toggleTask = (id: number): void => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const handleAddTask = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), badge: newTaskTag.trim() || "TASK", title: newTaskTitle.trim(), done: false },
      ...prev,
    ]);
    setNewTaskTitle("");
    setNewTaskTag("");
    setShowAddForm(false);
  };

  const deleteTask = (id: number): void => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter((task) => task.done).length;
  const activeTask = tasks.find((task) => !task.done);
  const progressPercent = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const radius = 94;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - secondsLeft / totalSeconds);

  const modes: Array<{ key: FocusModeKey; label: string; mins: number }> = [
    { key: "deep", label: "50m", mins: 50 },
    { key: "pomodoro", label: "25m", mins: 25 },
    { key: "short", label: "5m", mins: 5 },
    { key: "long", label: "15m", mins: 15 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div className="row-between">
        <div>
          <div className="micro-label">{t.subtitle}</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.title}</h1>
        </div>
        <Button variant={dnd ? "filled" : "tonal"} size="s" onClick={() => setDnd(!dnd)}>
          {dnd ? t.dndOn : t.dndOff}
        </Button>
      </div>

      <section className="focuser-main-grid">
        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.focusStudio}</span>
              <span className="m3-pill">{running ? t.active : t.ready}</span>
            </div>

            <Chips
              value={modeKey}
              selection="single"
              ariaLabel="Timer modes"
              onChange={(event) => {
                const found = modes.find((m) => m.key === event.detail.value);
                if (found) selectMode(found.key, found.mins);
              }}
            >
              {modes.map((m) => (
                <Chip key={m.key} value={m.key} variant="filter">{m.label}</Chip>
              ))}
            </Chips>

            <div className="ring-wrapper">
              <svg width="220" height="220" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="110" cy="110" r={radius} stroke="var(--mtrl-sys-color-surface-container-highest)" strokeWidth="8" fill="none" />
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  stroke="var(--mtrl-sys-color-primary)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: "stroke-dashoffset 0.5s ease" }}
                />
              </svg>
              <div className="ring-center">
                <div className="micro-label">{t.remaining}</div>
                <div className="ring-digits">{mins}:{secs}</div>
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <span className="m3-pill">
                {activeTask ? `${t.targetPrefix}: ${activeTask.title}` : t.noTarget}
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
              <Button variant="filled" onClick={() => setRunning(!running)}>
                {running ? t.pauseSession : t.startSession}
              </Button>
              <Button
                variant="tonal"
                icon={REFRESH_ICON}
                onClick={() => { setRunning(false); setSecondsLeft(totalSeconds); }}
              >
                {t.reset}
              </Button>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad" style={{ height: "100%", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className="row-between">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.taskQueue}</h3>
                  <span className="m3-pill secondary">{tasks.length - completedCount} {t.activeCount}</span>
                </div>
                <Button variant="filled" size="s" icon={ADD_ICON} onClick={() => setShowAddForm(!showAddForm)}>
                  {showAddForm ? t.cancel : t.addTask}
                </Button>
              </div>

              {showAddForm && (
                <form onSubmit={handleAddTask} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <TextField
                    variant="outlined"
                    label={t.taskNamePlaceholder}
                    value={newTaskTitle}
                    onInput={(event) => setNewTaskTitle(event.detail.value)}
                    required
                  />
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <div style={{ flex: 1 }}>
                      <TextField
                        variant="outlined"
                        label={t.tagPlaceholder}
                        value={newTaskTag}
                        onInput={(event) => setNewTaskTag(event.detail.value)}
                      />
                    </div>
                    <Button type="submit" variant="filled" size="s">{t.add}</Button>
                  </div>
                </form>
              )}

              {tasks.length === 0 ? (
                <div className="empty-box">
                  <span>{t.emptyQueue}</span>
                  <Button variant="tonal" size="s" onClick={() => setShowAddForm(true)}>{t.addFirstTask}</Button>
                </div>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className="row-between" style={{ padding: "4px 0" }}>
                    <Checkbox checked={task.done} onChange={() => toggleTask(task.id)}>
                      {task.title}
                    </Checkbox>
                    <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      <span className="m3-pill primary">{task.badge}</span>
                      <IconButton icon={DELETE_ICON} ariaLabel="Delete task" variant="standard" onClick={() => deleteTask(task.id)} />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div>
              <div className="row-between" style={{ marginBottom: "8px" }}>
                <span className="micro-label">{t.queueThroughput}</span>
                <strong>{completedCount} / {tasks.length} {t.completed}</strong>
              </div>
              <Progress value={progressPercent} ariaLabel={t.queueThroughput} />
            </div>
          </div>
        </Card>
      </section>

      <section className="stats-grid">
        <Card variant="filled">
          <div className="card-body-pad">
            <span className="micro-label">{t.todayFocus}</span>
            <div className="stat-big">0h 00m</div>
          </div>
        </Card>
        <Card variant="filled">
          <div className="card-body-pad">
            <span className="micro-label">{t.completedSessions}</span>
            <div className="stat-big">0 <span className="micro-label">{t.cycles}</span></div>
          </div>
        </Card>
        <Card variant="filled">
          <div className="card-body-pad">
            <span className="micro-label">{t.currentStreak}</span>
            <div className="stat-big">0 <span className="micro-label">{t.days}</span></div>
          </div>
        </Card>
      </section>
    </div>
  );
}