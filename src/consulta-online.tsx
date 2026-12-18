import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { initTracking } from "./lib/tracking";
import { WHATSAPP_ATENDIMENTO } from "./config/site";

initTracking();

// Quem chega pelo Google manda uma mensagem própria no WhatsApp,
// para a equipe saber a origem e marcar a etiqueta "Pago Google".
const MENSAGEM_GOOGLE = "Olá! Vim pelo Google e quero agendar uma consulta";
document.addEventListener(
  "click",
  (event) => {
    const link = (event.target as Element | null)?.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    if (!link.href.includes(`wa.me/${WHATSAPP_ATENDIMENTO}`)) return;
    link.href = `https://wa.me/${WHATSAPP_ATENDIMENTO}?text=${encodeURIComponent(MENSAGEM_GOOGLE)}`;
  },
  { capture: true },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App variante="google" />
  </StrictMode>,
);
