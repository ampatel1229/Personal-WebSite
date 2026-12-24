"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Plus, Trash2 } from "lucide-react";
import { schema, type Content } from "@/lib/schema";
import { featuredCount, visuals } from "@/lib/projectConfig";
import { publish, logout } from "./actions";

const visualLabels: Record<(typeof visuals)[number], string> = {
  er: "Emergency room",
  football: "Football",
  racing: "Formula 1",
  combine: "NFL Combine",
  soccer: "Soccer",
  fraud: "Fraud",
  trend: "Trend chart",
  securify: "Securify redaction",
  msp: "MSP onboarding",
};
type Field = string | Field[] | { [key: string]: Field };
type Section = keyof Content;
function label(key: string) {
  if (key === "constructorName") return "Favorite F1 constructor";
  if (key === "driver") return "Favorite F1 driver";
  if (key === "sports") return "Beyond the Data";
  return key
    .replace(/[A-Z]/g, (x) => " " + x)
    .replace(/^./, (x) => x.toUpperCase());
}
function blank(value: Field): Field {
  if (typeof value === "string") return "";
  if (Array.isArray(value)) return [blank(value[0])];
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [
      k,
      k === "visual" ? "trend" : blank(v),
    ]),
  );
}
function Fields({
  name,
  data,
  change,
}: {
  name: string;
  data: Field;
  change: (v: Field) => void;
}) {
  if (typeof data === "string") {
    if (name === "projectSource") {
      const confidential = data === "confidential";
      return (
        <div className="grid gap-3">
          <label>
            Source visibility
            <select
              value={confidential ? "confidential" : "public"}
              onChange={(e) =>
                change(e.target.value === "confidential" ? "confidential" : "")
              }
            >
              <option value="public">Public GitHub link</option>
              <option value="confidential">Confidential (no link)</option>
            </select>
          </label>
          {!confidential && (
            <Fields name="source" data={data} change={change} />
          )}
        </div>
      );
    }
    const props = {
      value: data,
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => change(e.target.value),
    };
    return (
      <label>
        {label(name)}
        {name === "visual" ? (
          <select {...props}>
            {visuals.map((v) => (
              <option key={v} value={v}>
                {visualLabels[v]}
              </option>
            ))}
          </select>
        ) : /intro|story|paragraph|headline|summary|details|problem|approach|implementation|overview|text|results|description|example/i.test(
            name,
          ) ? (
          <textarea rows={3} {...props} />
        ) : (
          <input {...props} />
        )}
      </label>
    );
  }
  if (!Array.isArray(data))
    return (
      <div className="grid gap-4">
        {Object.entries(data).map(([k, v]) => (
          <Fields
            key={k}
            name={k === "source" && "visual" in data ? "projectSource" : k}
            data={v}
            change={(x) => change({ ...data, [k]: x })}
          />
        ))}
      </div>
    );
  const complex = typeof data[0] !== "string";
  const move = (i: number, step: number) => {
    const next = [...data];
    next.splice(i + step, 0, ...next.splice(i, 1));
    change(next);
  };
  return (
    <div className="fieldgroup">
      <h3>{label(name)}</h3>
      {data.map((v, i) => {
        const tools = (
          <div className="flex tools">
            <button
              aria-label={"Move " + name + " " + (i + 1) + " up"}
              disabled={!i}
              onClick={() => move(i, -1)}
            >
              <ArrowUp />
            </button>
            <button
              aria-label={"Move " + name + " " + (i + 1) + " down"}
              disabled={i === data.length - 1}
              onClick={() => move(i, 1)}
            >
              <ArrowDown />
            </button>
            <button
              aria-label={"Remove " + name + " " + (i + 1)}
              disabled={data.length === 1}
              onClick={() => {
                if (!complex || confirm("Remove this entry from the draft?"))
                  change(data.filter((_, j) => i !== j));
              }}
            >
              <Trash2 />
            </button>
          </div>
        );
        const field = (
          <Fields
            name={name + " " + (i + 1)}
            data={v}
            change={(x) => change(data.map((a, j) => (i === j ? x : a)))}
          />
        );
        return complex ? (
          <details key={i}>
            <summary>
              {i + 1}. {String(Object.values(v)[0] || "New entry")}
            </summary>
            {tools}
            {field}
          </details>
        ) : (
          <div className="flex items-center gap-1" key={i}>
            {field}
            {tools}
          </div>
        );
      })}
      <button
        className="textlink"
        onClick={() => change([...data, blank(data[0])])}
      >
        <Plus />
        Add entry
      </button>
    </div>
  );
}
export default function Editor({ initial }: { initial: Content }) {
  const [saved, setSaved] = useState(initial),
    [draft, set] = useState(initial),
    [tab, select] = useState<Section>("profile"),
    [msg, say] = useState(""),
    [busy, wait] = useState(false);
  const dirty = draft !== saved;
  useEffect(() => {
    if (!dirty) return;
    function guard(e: BeforeUnloadEvent) {
      e.preventDefault();
    }
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [dirty]);
  async function restore(file: File) {
    try {
      const result = schema.safeParse(JSON.parse(await file.text()));
      if (!result.success) {
        say("Invalid backup. Check the fields and project links.");
        return;
      }
      if (dirty && !confirm("Replace your current draft with this backup?"))
        return;
      set(result.data);
      say("Backup loaded. Review and publish to apply.");
    } catch {
      say("Couldn’t open the backup. Choose an exported JSON file.");
    }
  }
  function backup() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(saved, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  async function save() {
    wait(true);
    try {
      const error = await publish(draft);
      if (error) say(error);
      else {
        setSaved(draft);
        say("Changes published.");
      }
    } catch {
      say("Save failed. Check your connection and try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <main className="admin editor">
      <header className="flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-3xl">Portfolio editor</h1>
        <a className="textlink" href="/" target="_blank">
          View site <ArrowUpRight />
        </a>
        <form
          action={logout}
          onSubmit={(e) => {
            if (dirty && !confirm("Discard unsaved changes and sign out?"))
              e.preventDefault();
          }}
        >
          <button>Sign out</button>
        </form>
      </header>
      <div className="editbody">
        <aside>
          {(Object.keys(draft) as Section[]).map((k) => (
            <button
              key={k}
              aria-pressed={k === tab}
              onClick={() => {
                select(k);
                window.scrollTo(0, 0);
              }}
            >
              {label(k)}
            </button>
          ))}
          <button onClick={backup}>Export backup</button>
          <label className="restore">
            Load backup
            <input
              type="file"
              className="sr-only backupInput"
              accept=".json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) restore(file);
                e.target.value = "";
              }}
            />
          </label>
        </aside>
        <div>
          <h2 className="text-4xl mb-6">{label(tab)}</h2>
          {tab === "projects" && (
            <p className="mb-6">
              The first {featuredCount} entries are featured. NFL mode puts
              football ahead of racing. Choose Confidential to remove the source
              link. Public entries with an empty Source link to your GitHub
              profile.
            </p>
          )}
          <Fields
            key={tab}
            name={tab}
            data={draft[tab]}
            change={(x) => {
              set({ ...draft, [tab]: x });
              say("");
            }}
          />
        </div>
      </div>
      <div className="savebar">
        <span role="status">
          {msg || (dirty ? "Unsaved changes" : "Up to date")}
        </span>
        <button
          disabled={!dirty || busy}
          onClick={() => {
            if (confirm("Discard all unpublished changes?")) {
              set(saved);
              say("");
            }
          }}
        >
          Discard
        </button>
        <button
          className="btn primary"
          disabled={!dirty || busy}
          onClick={save}
        >
          {busy ? "Saving…" : "Publish changes"}
        </button>
      </div>
    </main>
  );
}
