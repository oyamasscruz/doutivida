import { TRACKING, WHATSAPP_ATENDIMENTO } from "../config/site";

type Consent = "granted" | "denied";

const CONSENT_KEY = "doutivida-consent";
export const OPEN_COOKIE_SETTINGS_EVENT = "doutivida:open-cookie-settings";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: unknown;
    };
    _fbq?: unknown;
  }
}

let loaded = false;

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // navegação privada sem storage: segue só nesta visita
  }
  if (value === "granted") loadTracking();
  else window.gtag?.("consent", "update", deniedConsent());
}

function deniedConsent() {
  return {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  };
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadGoogle() {
  const firstId = TRACKING.ga4Id || TRACKING.googleAdsId;
  if (!firstId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ...deniedConsent(),
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "denied", // saúde: sem remarketing/anúncios personalizados (política do Google)
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  if (TRACKING.ga4Id) window.gtag("config", TRACKING.ga4Id);
  if (TRACKING.googleAdsId) window.gtag("config", TRACKING.googleAdsId);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${firstId}`);
}

function loadMeta() {
  if (!TRACKING.metaPixelId || window.fbq) return;

  type Fbq = NonNullable<Window["fbq"]> & { queue: unknown[] };
  const fbq: Fbq = Object.assign(
    (...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    },
    { queue: [] as unknown[] },
  );
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  loadScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", TRACKING.metaPixelId);
  fbq("track", "PageView");
}

export function loadTracking() {
  if (loaded) return;
  loaded = true;
  loadGoogle();
  loadMeta();
}

/** Onde o botão está na página: menu, hero, como-funciona, servicos, rodape... */
function ctaLocation(link: HTMLAnchorElement) {
  if (link.closest("header")) return "menu";
  if (link.closest("footer")) return "rodape";
  const section = link.closest("[id]");
  return section && section.id !== "root" ? section.id : "hero";
}

export function trackWhatsappClick(link: HTMLAnchorElement) {
  const local = ctaLocation(link);
  const botao = link.textContent?.trim() || link.getAttribute("aria-label") || "";

  window.fbq?.("track", "Contact", { content_name: local });
  window.gtag?.("event", "generate_lead", {
    method: "whatsapp",
    cta_local: local,
    cta_texto: botao,
  });
  if (TRACKING.googleAdsId && TRACKING.googleAdsConversionLabel) {
    window.gtag?.("event", "conversion", {
      send_to: `${TRACKING.googleAdsId}/${TRACKING.googleAdsConversionLabel}`,
    });
  }
}

/** Liga o rastreamento e escuta cliques em qualquer link do WhatsApp de atendimento. */
export function initTracking() {
  if (getConsent() === "granted") loadTracking();

  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (!link.href.includes(`wa.me/${WHATSAPP_ATENDIMENTO}`)) return;
      trackWhatsappClick(link);
    },
    { capture: true },
  );
}
