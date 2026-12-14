import { useEffect, useState, type Dispatch, type SetStateAction, type FormEvent } from "react";
import { Card, Button, Chips, Chip, TextField, Select, SelectOption } from "material/react";
import type { Snippet, CodeLanguage } from "../types";
import type { TranslationSchema } from "../i18n";
import { db } from "../db";
import { ADD_ICON, COPY_ICON, DELETE_ICON, EDIT_ICON } from "../components/Icons";

interface CodeBlocksPageProps {
  snippets: Snippet[];
  setSnippets: Dispatch<SetStateAction<Snippet[]>>;
  t: TranslationSchema["codeBlocks"];
}

type LangFilter = "All" | CodeLanguage;
const languageOptions: CodeLanguage[] = ["TypeScript", "Rust", "C#", "Python", "SQL", "XAML"];

export default function CodeBlocksPage({ snippets, setSnippets, t }: CodeBlocksPageProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [langFilter, setLangFilter] = useState<LangFilter>("All");
  const [query, setQuery] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState<string>("");
  const [newLang, setNewLang] = useState<CodeLanguage>("TypeScript");
  const [newTags, setNewTags] = useState<string>("");
  const [newCode, setNewCode] = useState<string>("");

  useEffect(() => {
    let active = true;
    const loadSnippets = async () => {
      try {
        const saved = await db.codeblocks.orderBy("id").reverse().toArray();
        if (active) setSnippets(saved);
      } catch (error) {
        console.error(t.codeBlockLoadingError, error);
      }
    };
    void loadSnippets();
    return () => {
      active = false;
    };
  }, [setSnippets, t.codeBlockLoadingError]);

  const visibleSnippets = snippets.filter((s) => {
    const matchLang = langFilter === "All" || s.lang === langFilter;
    const matchText = s.title.toLowerCase().includes(query.toLowerCase());
    return matchLang && matchText;
  });

  const activeSnippet = snippets.find((s) => s.id === selectedId) ?? visibleSnippets[0] ?? null;
  const codeLines = activeSnippet ? activeSnippet.code.split("\n") : [];

  const openCreateForm = (): void => {
    setEditingId(null);
    setNewTitle("");
    setNewLang("TypeScript");
    setNewTags("");
    setNewCode("");
    setIsFormOpen(true);
  };

  const openEditForm = (snippet: Snippet): void => {
    setEditingId(snippet.id);
    setNewTitle(snippet.title);
    setNewLang(snippet.lang);
    setNewTags(snippet.tags.join(", "));
    setNewCode(snippet.code);
    setIsFormOpen(true);
  };

  const closeForm = (): void => {
    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleSave = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!newTitle.trim() || !newCode.trim()) return;

    const recordData: Omit<Snippet, "id"> = {
      lang: newLang,
      badge: newLang,
      time: "●",
      title: newTitle.trim(),
      meta: `${newCode.split("\n").length}L`,
      tags: newTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`)),
      code: newCode,
    };

    try {
      if (editingId !== null) {
        await db.codeblocks.update(editingId, recordData);
        setSnippets((prev) =>
          prev.map((s) => (s.id === editingId ? { ...recordData, id: editingId } : s))
        );
        setSelectedId(editingId);
      } else {
        const id = await db.codeblocks.add(recordData as Snippet);
        const created: Snippet = { ...recordData, id: Number(id) };
        setSnippets((prev) => [created, ...prev]);
        setSelectedId(created.id);
      }
      closeForm();
      setNewTitle("");
      setNewTags("");
      setNewCode("");
    } catch (error) {
      console.error(t.codeBlockSavingError, error);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    try {
      await db.codeblocks.delete(id);
      setSnippets((prev) => prev.filter((s) => s.id !== id));
      if (selectedId === id) setSelectedId(null);
      if (editingId === id) closeForm();
    } catch (error) {
      console.error(t.codeBlockDeletingError, error);
    }
  };

  const handleCopy = (): void => {
    if (!activeSnippet) return;
    void navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const filterList: LangFilter[] = ["All", "C#", "Rust", "TypeScript", "Python", "SQL"];

  return (
    <div className="code-blocks-layout">
      {/* SOL PANEL */}
      <Card variant="filled">
        <div className="card-body-pad">
          <div className="row-between">
            <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.codeRepository}</h3>
            <span className="m3-pill secondary">{snippets.length} {t.storedCount}</span>
          </div>

          <TextField
            variant="outlined"
            label={t.filterPlaceholder}
            value={query}
            onInput={(event) => setQuery(event.detail.value)}
          />

          <Chips
            value={langFilter}
            selection="single"
            ariaLabel="Language filter"
            onChange={(event) => {
              const val = event.detail.value as LangFilter;
              setLangFilter(val || "All");
            }}
          >
            {filterList.map((tab) => (
              <Chip key={tab} value={tab} variant="filter">
                {tab === "All" ? `${t.all} (${snippets.length})` : tab}
              </Chip>
            ))}
          </Chips>

          <div className="repo-list">
            {visibleSnippets.length === 0 ? (
              <div className="empty-box">
                <div>{t.emptyList}</div>
                <Button variant="filled" size="s" icon={ADD_ICON} onClick={openCreateForm}>
                  {t.addFirstCode}
                </Button>
              </div>
            ) : (
              visibleSnippets.map((item) => {
                const selected = activeSnippet?.id === item.id && !isFormOpen;
                return (
                  <Card
                    key={item.id}
                    variant={selected ? "elevated" : "outlined"}
                    clickable
                    onClick={() => {
                      closeForm();
                      setSelectedId(item.id);
                    }}
                  >
                    <div className="card-body-pad" style={{ padding: "12px 14px", gap: "4px" }}>
                      <div className="row-between">
                        <span className="m3-pill primary">{item.badge}</span>
                        <span className="micro-label">{item.meta}</span>
                      </div>
                      <strong style={{ fontFamily: "var(--font-headline)" }}>{item.title}</strong>
                    </div>
                  </Card>
                );
              })
            )}
          </div>

          <div className="row-between">
            <span className="micro-label">{t.items}: {snippets.length}</span>
            <Button variant="filled" size="s" icon={ADD_ICON} onClick={openCreateForm}>
              {t.newBtn}
            </Button>
          </div>
        </div>
      </Card>

      {/* SAĞ PANEL */}
      <Card variant="filled">
        <div className="card-body-pad" style={{ height: "100%" }}>
          {isFormOpen ? (
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="row-between">
                <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>
                  {editingId !== null ? t.editTitle : t.createTitle}
                </h2>
                <Button type="button" variant="text" onClick={closeForm}>
                  {t.cancel}
                </Button>
              </div>

              <div className="settings-2col">
                <TextField
                  variant="outlined"
                  label={t.titlePlaceholder}
                  value={newTitle}
                  onInput={(event) => setNewTitle(event.detail.value)}
                  required
                />
                <Select
                  variant="outlined"
                  label="Language"
                  value={newLang}
                  onChange={(event) => {
                    const selected = languageOptions.find((l) => l === event.detail.value);
                    if (selected) setNewLang(selected);
                  }}
                >
                  {languageOptions.map((language) => (
                    <SelectOption key={language} value={language}>{language}</SelectOption>
                  ))}
                </Select>
              </div>

              <TextField
                variant="outlined"
                label={t.tagsPlaceholder}
                value={newTags}
                onInput={(event) => setNewTags(event.detail.value)}
              />

              <textarea
                className="code-editor-textarea"
                placeholder={t.codePlaceholder}
                value={newCode}
                onChange={(event) => setNewCode(event.target.value)}
                required
              />

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button type="submit" variant="filled">{t.saveCode}</Button>
              </div>
            </form>
          ) : activeSnippet ? (
            <>
              <div className="row-between">
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{activeSnippet.title}</h2>
                  <span className="m3-pill primary">{activeSnippet.lang}</span>
                  {activeSnippet.tags.map((tag) => (
                    <span key={tag} className="m3-pill">{tag}</span>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <Button variant="filled" size="s" icon={COPY_ICON} onClick={handleCopy}>
                    {copied ? t.copied : t.copyCode}
                  </Button>
                  <Button variant="tonal" size="s" icon={EDIT_ICON} onClick={() => openEditForm(activeSnippet)}>
                    {t.editBtn}
                  </Button>
                  <Button variant="tonal" size="s" icon={ADD_ICON} onClick={openCreateForm}>
                    {t.newBtn}
                  </Button>
                  <Button variant="outlined" size="s" icon={DELETE_ICON} onClick={() => void handleDelete(activeSnippet.id)}>
                    {t.delete}
                  </Button>
                </div>
              </div>

              <div className="code-surface" style={{ flex: 1 }}>
                {codeLines.map((line, i) => (
                  <div key={i} className="code-line">
                    <span className="line-num">{i + 1}</span>
                    <span>{line || " "}</span>
                  </div>
                ))}
              </div>

              <div className="row-between">
                <span className="micro-label">{t.lines}: {codeLines.length} / {t.chars}: {activeSnippet.code.length}</span>
                <span className="micro-label" style={{ color: "var(--mtrl-sys-color-secondary)" }}>{t.syncedLocally}</span>
              </div>
            </>
          ) : (
            <div className="empty-box" style={{ margin: "auto", maxWidth: "380px" }}>
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.emptyEditorTitle}</h3>
              <p style={{ margin: 0 }}>{t.emptyEditorDesc}</p>
              <Button variant="filled" icon={ADD_ICON} onClick={openCreateForm}>
                {t.addNewBlock}
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}