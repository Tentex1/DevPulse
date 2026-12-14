import { Dexie, type EntityTable } from 'dexie';
import type { Snippet } from './types';

export const db = new Dexie('CodeBlocksDB') as Dexie & {
    codeblocks: EntityTable<Snippet, "id">;
};

db.version(1).stores({
    codeblocks: "++id, lang, badge, time, title, meta, *tags, code",
});

export type { Snippet };
