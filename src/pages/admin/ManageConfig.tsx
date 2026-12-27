import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import RichTextEditor from "../../components/RichTextEditor";
import type { BirthdayConfig } from "../../data/defaultConfig";
import { isSupabaseConfigured } from "../../lib/supabase";
import { getConfig, saveConfig } from "../../services/config.service";

interface Field {
  key: keyof BirthdayConfig;
  label: string;
  type?: "textarea" | "rich";
  hint?: string;
}

const SECTIONS: { title: string; fields: Field[] }[] = [
  {
    title: "Landing page",
    fields: [
      { key: "landing_title", label: "Title, small line" },
      { key: "landing_name", label: "Title, big line" },
      { key: "surprise_button", label: "Surprise button text" },
    ],
  },
  {
    title: "Question popup",
    fields: [
      { key: "question_title", label: "Question", type: "textarea" },
      {
        key: "question_answers",
        label: "Correct answers",
        hint: "Separate with commas. Capital letters don't matter.",
      },
      { key: "right_text", label: "Right answer text" },
      { key: "wrong_text", label: "Wrong answer text", hint: "Shown after 3 wrong tries." },
    ],
  },
  {
    title: "Envelope",
    fields: [
      { key: "envelope_intro", label: "Small line above the title" },
      { key: "envelope_title", label: "Envelope title" },
      { key: "envelope_card_text", label: "Text on the card inside" },
    ],
  },
  {
    title: "Letter",
    fields: [
      { key: "letter_greeting", label: "Greeting" },
      { key: "letter_body", label: "Letter", type: "rich" },
      { key: "letter_regards", label: "Regards", type: "textarea" },
    ],
  },
  {
    title: "Gallery page",
    fields: [
      { key: "gallery_label", label: "Small label" },
      { key: "gallery_title", label: "Gallery title" },
    ],
  },
];

const inputClass =
  "w-full rounded-xl border border-blush bg-white px-3 py-2.5 text-base outline-none focus:border-wine";

export default function ManageConfig() {
  const [config, setConfig] = useState<BirthdayConfig | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const savingRef = useRef(false); // blocks a fast double tap

  const load = useCallback(async () => {
    setLoadFailed(false);
    try {
      setConfig(await getConfig());
    } catch (e) {
      console.error("Could not load config_birthday", e);
      setLoadFailed(true);
    }
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured) load();
  }, [load]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const update = (key: keyof BirthdayConfig, value: string) =>
    setConfig((current) => current && { ...current, [key]: value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!config || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    try {
      await saveConfig(config);
      setNotice({ ok: true, text: "Saved." });
    } catch (e) {
      console.error("Could not save config_birthday", e);
      setNotice({ ok: false, text: "Not saved. Please try again." });
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <main className="paper min-h-[100svh]">
      <div className="mx-auto w-full max-w-2xl px-4 pb-28 pt-6">
        <header className="mb-5 flex items-center justify-between gap-3">
          <h1 className="font-display text-2xl text-wine">Edit page text</h1>
          <nav className="flex gap-4 text-sm font-bold text-wine">
            <Link to="/admin/gallery">Photos</Link>
            {/* A full page load, so the site picks up the saved text. */}
            <a href={import.meta.env.BASE_URL}>View site</a>
          </nav>
        </header>

        {!isSupabaseConfigured ? (
          <p className="rounded-2xl bg-white p-6 text-center shadow-md">
            Add your Supabase URL and key to <code>.env</code>, then restart{" "}
            <code>npm run dev</code>.
          </p>
        ) : loadFailed ? (
          <div role="alert" className="py-10 text-center">
            <p className="mb-4">
              The text couldn&apos;t load. Have you run <code>supabase/config.sql</code>?
            </p>
            <button className="btn" onClick={load}>
              Try again
            </button>
          </div>
        ) : !config ? (
          <p role="status" className="py-10 text-center">
            Loading...
          </p>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-4 rounded-2xl bg-white p-4 shadow-md">
                <h2 className="font-display text-xl text-wine">{section.title}</h2>
                {section.fields.map(({ key, label, type, hint }) => (
                  <div key={key}>
                    <label htmlFor={key} className="mb-1 block text-sm font-bold">
                      {label}
                    </label>
                    {type === "rich" ? (
                      <RichTextEditor
                        value={config[key]}
                        label={label}
                        onChange={(html) => update(key, html)}
                      />
                    ) : type === "textarea" ? (
                      <textarea
                        id={key}
                        required
                        rows={3}
                        value={config[key]}
                        onChange={(e) => update(key, e.target.value)}
                        className={inputClass}
                      />
                    ) : (
                      <input
                        id={key}
                        required
                        value={config[key]}
                        onChange={(e) => update(key, e.target.value)}
                        className={inputClass}
                      />
                    )}
                    {hint && <p className="mt-1 text-xs text-ink/70">{hint}</p>}
                  </div>
                ))}
              </section>
            ))}
            <div className="sticky bottom-4 z-20">
              <button
                type="submit"
                disabled={saving}
                className="btn w-full shadow-xl disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        )}
      </div>

      {notice && (
        <p
          role={notice.ok ? "status" : "alert"}
          className={`fixed inset-x-4 top-4 z-30 mx-auto max-w-md rounded-2xl px-4 py-3 text-center font-bold shadow-xl ${
            notice.ok ? "bg-gold text-night" : "bg-wine text-cream"
          }`}
        >
          {notice.text}
        </p>
      )}
    </main>
  );
}
