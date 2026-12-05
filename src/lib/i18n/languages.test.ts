import { describe, expect, it } from "vitest";
import { en } from "./en.js";
import { languages, languageByCode, matchBrowserLanguage } from "./languages.js";
import type { Dict, Message } from "./types.js";

const modules = import.meta.glob<{ dict: Dict }>("./langs/*.ts", { eager: true });
const byCode: Record<string, Dict> = {};
for (const [path, mod] of Object.entries(modules)) byCode[path.replace("./langs/", "").replace(".ts", "")] = mod.dict;

const placeholders = (m: Message): string[] =>
  (typeof m === "string" ? [m] : [m.one, m.other]).flatMap((s) => s.match(/\{\w+\}/g) ?? []).sort();

describe("language registry", () => {
  it("registers every dictionary file", () => {
    expect(Object.keys(byCode).filter((c) => !languageByCode[c])).toEqual([]);
  });

  it("has unique codes", () => {
    expect(new Set(languages.map((l) => l.code)).size).toBe(languages.length);
  });

  it("maps browser tags to supported codes", () => {
    expect(matchBrowserLanguage("pt-BR")).toBe("pt");
    expect(matchBrowserLanguage("zh-TW")).toBe("zh-Hant");
    expect(matchBrowserLanguage("zh-CN")).toBe("zh");
    expect(matchBrowserLanguage("tl")).toBe("fil");
    expect(matchBrowserLanguage("xx")).toBeNull();
  });
});

describe.each(Object.entries(byCode))("dictionary %s", (code, dict) => {
  it("only uses keys that exist in English", () => {
    expect(Object.keys(dict).filter((k) => !(k in en))).toEqual([]);
  });

  it("covers every English key", () => {
    expect(Object.keys(en).filter((k) => !(k in dict))).toEqual([]);
  });

  it("keeps {placeholders} and plural shape identical to English", () => {
    const bad = Object.keys(dict).filter((k) => {
      const a = en[k], b = dict[k];
      if (!a || !b) return false;
      if ((typeof a === "string") !== (typeof b === "string")) return true;
      return placeholders(a).join() !== placeholders(b).join();
    });
    expect(bad).toEqual([]);
  });
});
