import { useEffect, useState } from "react";

interface Settings {
  enabled: boolean;
  guestsEnabled: boolean;
  publicUrl: string | null;
}
let settings: Promise<Settings> | undefined;
export function useKaname() {
  const [value, setValue] = useState<Settings>();
  useEffect(() => {
    let active = true;
    settings ??= fetch("/api/auth/kaname/config")
      .then(async (response) => {
        if (!response.ok) throw new Error();
        return (await response.json()) as Settings;
      })
      .catch(() => {
        settings = undefined;
        return { enabled: false, guestsEnabled: false, publicUrl: null };
      });
    void settings.then((result) => {
      if (active) setValue(result);
    });
    return () => {
      active = false;
    };
  }, []);
  return value;
}
/** Own bytes are live; the other sites come from Kaname's last known report. */
function shared(own: number, storage: { usedBytes: number; byService: Record<string, number> }) {
  return own + Math.max(0, storage.usedBytes - (storage.byService.tsudoi ?? 0));
}
export function KanameAccount({ admin }: { admin: boolean }) {
  const settings = useKaname();
  const [quota, setQuota] = useState<{
    limits: Record<string, number | null>;
    storage?: { poolBytes: number | null; usedBytes: number; byService: Record<string, number> };
    usage: { storageBytes: number; counts: Record<string, number> };
  }>();
  useEffect(() => {
    if (!settings?.enabled) return;
    let active = true;
    void fetch("/api/kaname/account")
      .then(async (r) => {
        if (r.ok) {
          const data = await r.json();
          if (active) setQuota(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [settings]);
  if (!settings?.enabled || !settings.publicUrl) return null;
  const fmt = new Intl.NumberFormat("ru", { maximumFractionDigits: 1 });
  const mb = (bytes: number) => fmt.format(bytes / 1000000) + " МБ";
  return (
    <section aria-label="Кабинет Kaname">
      {quota && quota.storage && (
        <p>
          Хранилище Tsudoi · {mb(quota.usage.storageBytes)}. Общее хранилище всех сервисов ·{" "}
          {mb(shared(quota.usage.storageBytes, quota.storage))}
          {quota.storage.poolBytes === null ? " · без лимита" : " из " + mb(quota.storage.poolBytes)}
        </p>
      )}
      {quota && !quota.storage && (
        <p>
          Хранилище · {mb(quota.usage.storageBytes)}
          {quota.limits.storageBytes !== null ? " из " + mb(quota.limits.storageBytes) : " · без лимита"}
        </p>
      )}
      {quota && (
        <p>
          Свои группы · {quota.usage.counts.groups ?? 0}
          {quota.limits.groups == null ? " · без лимита" : " из " + quota.limits.groups}
        </p>
      )}
      <p>
        <a href={settings.publicUrl}>Кабинет Kaname</a>
        {admin && (
          <>
            {" "}
            · <a href="/admin">Управление площадкой</a>
          </>
        )}
      </p>
    </section>
  );
}
