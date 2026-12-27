import { useEffect, useState } from "react";
import { DEFAULT_CONFIG, type BirthdayConfig } from "../data/defaultConfig";
import { isSupabaseConfigured } from "../lib/supabase";
import { getConfig } from "../services/config.service";

// Loaded once per visit and shared by every page.
let cached: BirthdayConfig | null = isSupabaseConfigured ? null : DEFAULT_CONFIG;

/** Text for the public pages. Falls back to the default text if loading fails. */
export function useConfig() {
  const [config, setConfig] = useState(cached);

  useEffect(() => {
    if (config) return;
    let active = true;
    getConfig()
      .catch((e) => {
        console.error("Could not load the page text, using the defaults", e);
        return DEFAULT_CONFIG;
      })
      .then((loaded) => {
        cached = loaded;
        if (active) setConfig(loaded);
      });
    return () => {
      active = false;
    };
  }, [config]);

  return { config: config ?? DEFAULT_CONFIG, loading: !config };
}
