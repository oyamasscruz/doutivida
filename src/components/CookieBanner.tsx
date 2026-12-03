import { useEffect, useState } from "react";

import { getConsent, OPEN_COOKIE_SETTINGS_EVENT, setConsent } from "../lib/tracking";

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => getConsent() === null);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
  }, []);

  if (!visible) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-2xl md:bottom-5 md:flex md:items-center md:gap-6 md:p-5"
    >
      <p className="leading-relaxed">
        Usamos cookies para medir o acesso ao site e melhorar nossos anúncios
        (Google e Meta). Você pode aceitar ou recusar. Saiba mais na nossa{" "}
        <a
          href="/privacidade"
          className="font-semibold text-doutivida-blue-primary underline underline-offset-2"
        >
          Política de Privacidade
        </a>
        .
      </p>

      <div className="mt-4 flex shrink-0 gap-2 md:mt-0">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="flex-1 rounded-full border border-slate-300 px-5 py-2.5 font-semibold text-slate-600 transition hover:bg-slate-50 md:flex-none"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="flex-1 rounded-full bg-doutivida-blue-primary px-5 py-2.5 font-semibold text-white transition hover:brightness-110 md:flex-none"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
