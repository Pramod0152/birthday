import { DEFAULT_CONFIG, type BirthdayConfig } from "../data/defaultConfig";
import { supabase } from "../lib/supabase";

const TABLE = "config_birthday";

export async function getConfig(): Promise<BirthdayConfig> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("id", 1)
    .abortSignal(AbortSignal.timeout(5000)) // don't keep her waiting on a bad connection
    .maybeSingle();
  if (error) throw error;
  return { ...DEFAULT_CONFIG, ...data };
}

export async function saveConfig(config: BirthdayConfig) {
  const { error } = await supabase.from(TABLE).upsert({ ...config, id: 1 });
  if (error) throw error;
}
