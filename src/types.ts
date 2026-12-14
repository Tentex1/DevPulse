export type LanguageCode = "tr" | "en" | "ru";

export type NavId =
  | "Overview"
  | "Code Blocks"
  | "Dev Utils"
  | "Resource Monitor"
  | "Focuser"
  | "Settings";

export type CodeLanguage =
  | "TypeScript"
  | "Rust"
  | "C#"
  | "Python"
  | "SQL"
  | "XAML";

export interface Snippet {
  id: number;
  lang: CodeLanguage;
  badge: CodeLanguage;
  time: string;
  title: string;
  meta: string;
  tags: string[];
  code: string;
}

export interface FocusTask {
  id: number;
  badge: string;
  title: string;
  done: boolean;
}

declare global {
  interface Window {
    isTauri?: boolean;
    __TAURI_INTERNALS__?: unknown;
    __TAURI__?: unknown;
  }
}