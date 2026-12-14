// IDs de rastreamento. Deixe vazio ("") o que ainda não existe:
// o site simplesmente não carrega aquela ferramenta.
export const TRACKING = {
  /** Meta: Gerenciador de Eventos → ID do conjunto de dados (Pixel). Ex.: "123456789012345" */
  metaPixelId: "4191082467852987",
  /** Google Analytics 4: ID da métrica. Ex.: "G-ABC123XYZ" */
  ga4Id: "G-VYKQM9YY05",
  /** Google Ads: ID de conversão. Ex.: "AW-123456789" */
  googleAdsId: "AW-18635222715",
  /** Google Ads: rótulo da conversão "Clique no WhatsApp". Ex.: "AbCdEfGh123" */
  googleAdsConversionLabel: "8EsuCKaCvswdELvd-7VF",
};

// Dados da empresa exibidos no rodapé e na política de privacidade.
export const EMPRESA = {
  nome: "DoutiVida",
  /** Ex.: "12.345.678/0001-90" */
  cnpj: "69.813.355/0001-04",
};

/** Número de WhatsApp de atendimento (só dígitos, com DDI e DDD). */
export const WHATSAPP_ATENDIMENTO = "5562992548400";
