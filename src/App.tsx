import { useState, useEffect } from "react";
import { NavigationRail, NavigationRailItem, IconButton, Chips, Chip } from "material/react";
import "./App.css";
import { TRANSLATIONS } from "./i18n";
import type { LanguageCode, NavId, Snippet, FocusTask } from "./types";
import {
  OVERVIEW_ICON,
  CODE_ICON,
  UTILS_ICON,
  RESOURCE_ICON,
  FOCUSER_ICON,
  SETTINGS_ICON,
  BELL_ICON,
  USER_ICON,
} from "./components/Icons";

import OverviewPage from "./pages/OverviewPage";
import CodeBlocksPage from "./pages/CodeBlocksPage";
import DevUtilsPage from "./pages/DevUtilsPage";
import ResourceMonitorPage from "./pages/ResourceMonitorPage";
import FocuserPage from "./pages/FocuserPage";
import SettingsPage from "./pages/SettingsPage";

interface PhotinoExternal {
  sendMessage?: (message: string) => void;
  receiveMessage?: (callback: (message: string) => void) => void;
}

function checkIsDesktop(): boolean {
  if (typeof window === "undefined") return false;
  const ext = (window as unknown as { external?: PhotinoExternal }).external;
  const isPhotino =
    typeof ext?.sendMessage === "function" &&
    typeof ext?.receiveMessage === "function";

  return Boolean(
    isPhotino || window.isTauri || window.__TAURI_INTERNALS__ || window.__TAURI__
  );
}

function getInitialLang(): LanguageCode {
  const saved = localStorage.getItem("devpulse_lang");
  if (saved === "tr" || saved === "en" || saved === "ru") return saved;
  return "tr";
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavId>("Overview");
  const [isDesktop, setIsDesktop] = useState<boolean>(checkIsDesktop);
  const [lang, setLang] = useState<LanguageCode>(getInitialLang);
  const [railExpanded, setRailExpanded] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth > 960 : false
  );

  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [tasks, setTasks] = useState<FocusTask[]>([]);

  useEffect(() => {
    setIsDesktop(checkIsDesktop());
  }, []);

  const changeLanguage = (newLang: LanguageCode): void => {
    setLang(newLang);
    localStorage.setItem("devpulse_lang", newLang);
  };

  const t = TRANSLATIONS[lang];

  const navItems: Array<{ id: NavId; label: string; icon: string }> = [
    { id: "Overview", label: t.nav.overview, icon: OVERVIEW_ICON },
    { id: "Code Blocks", label: t.nav.codeBlocks, icon: CODE_ICON },
    { id: "Dev Utils", label: t.nav.devUtils, icon: UTILS_ICON },
    { id: "Resource Monitor", label: t.nav.resourceMonitor, icon: RESOURCE_ICON },
    { id: "Focuser", label: t.nav.focuser, icon: FOCUSER_ICON },
    { id: "Settings", label: t.nav.settings, icon: SETTINGS_ICON },
  ];

  const activeLabel = navItems.find((n) => n.id === activeNav)?.label ?? activeNav;

  return (
    <div className="app-shell">
      <div className="rail-shell">
        <NavigationRail
          value={activeNav}
          expanded={railExpanded}
          expandedWidth={240}
          ariaLabel={t.nav.modulesTitle}
          onChange={(event) => setActiveNav(event.detail.value as NavId)}
          onExpand={() => setRailExpanded(true)}
          onCollapse={() => setRailExpanded(false)}
        >
          {navItems.map((item) => {
            const isLocked = item.id === "Resource Monitor" && !isDesktop;
            return (
              <NavigationRailItem
                key={item.id}
                value={item.id}
                icon={item.icon}
                badge={isLocked ? "!" : undefined}
              >
                {item.label}
              </NavigationRailItem>
            );
          })}
        </NavigationRail>
      </div>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <div className="topbar-brand">
              <div className="brand-mark">&gt;_</div>
              <span className="brand-title">DevPulse</span>
              <span className="m3-pill hide-narrow" style={{ padding: "2px 8px", fontSize: "11px" }}>
                v1.4
              </span>
            </div>

            <span className="topbar-divider hide-narrow" />

            <div className="breadcrumb">
              <span className="hide-narrow">{t.topbar.workspace} / </span>
              <strong>{activeLabel}</strong>
            </div>

            <span className="m3-pill secondary hide-narrow">● {t.topbar.engineReady}</span>
          </div>

          <div className="topbar-right">
            <Chips
              value={lang}
              selection="single"
              ariaLabel="Language"
              onChange={(event) => {
                const val = event.detail.value;
                if (val === "tr" || val === "en" || val === "ru") {
                  changeLanguage(val);
                }
              }}
            >
              <Chip value="tr" variant="filter">TR</Chip>
              <Chip value="en" variant="filter">EN</Chip>
              <Chip value="ru" variant="filter">RU</Chip>
            </Chips>

            <span className={`m3-pill ${isDesktop ? "secondary" : "primary"} hide-narrow`}>
              {isDesktop ? t.topbar.desktopApp : t.topbar.webMode}
            </span>

            <IconButton icon={BELL_ICON} ariaLabel={t.topbar.notifications} variant="standard" />
            <IconButton icon={USER_ICON} ariaLabel={t.topbar.profile} variant="tonal" />
          </div>
        </header>

        <main className="content-area">
          {activeNav === "Overview" && (
            <OverviewPage
              snippets={snippets}
              tasks={tasks}
              setTasks={setTasks}
              isDesktop={isDesktop}
              onGoToCodeBlocks={() => setActiveNav("Code Blocks")}
              t={t.overview}
            />
          )}
          {activeNav === "Code Blocks" && (
            <CodeBlocksPage snippets={snippets} setSnippets={setSnippets} t={t.codeBlocks} />
          )}
          {activeNav === "Dev Utils" && <DevUtilsPage t={t.devUtils} />}
          {activeNav === "Resource Monitor" && (
            <ResourceMonitorPage isDesktop={isDesktop} t={t.resourceMonitor} />
          )}
          {activeNav === "Focuser" && (
            <FocuserPage tasks={tasks} setTasks={setTasks} t={t.focuser} />
          )}
          {activeNav === "Settings" && (
            <SettingsPage
              isDesktop={isDesktop}
              lang={lang}
              onChangeLang={changeLanguage}
              t={t.settings}
            />
          )}
        </main>
      </div>
    </div>
  );
}